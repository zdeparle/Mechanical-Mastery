import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Failure analysis and reliability · Final A', minutes:160,
  description:'Evaluate detection, survival and system reliability from assigned observations. Combine evidence without treating an unobserved event as a completed success.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'In a synthetic coupon population 12% have a defined defect. An inspection calls 80% of the defective coupons positive and 5% of sound ones positive. A randomly chosen coupon is called negative. Find the probability it has the defined defect, as a percentage.',
      label:'Defect probability after a negative', unit:'%', value:100*.024/(.024+.88*.95), abs:0.005,
      slips:[
        {value:20,feedback:'That is the probability of a negative call given a defect. The requested conditioning is reversed.'},
        {value:2.4,feedback:'This is the fraction of all coupons that are defective and called negative. Divide by the full negative-call fraction.'},
      ],
      hint:'List all ways a negative call can arise, including correct negative calls on sound coupons.',
      solution:[
        {text:'On a hypothetical base of 1000, 24 defective and 836 sound coupons test negative.',math:String.raw`P(-)=0.12(0.20)+0.88(0.95)=0.860`},
        {text:'The defective share of the negative group is',math:String.raw`100P(D\mid -)=100(0.024)/0.860=2.791\%`},
      ],
      check:'The result is lower than the prior 12%, but it remains above zero because some defects are missed.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A synthetic wear test reports the mass of material removed from a sliding strip. A second observation shows that most loss is concentrated in a narrow groove. Which additional information is needed to estimate maximum depth without assuming uniform wear?',
      correct:1,
      options:[
        {text:'Only a more precise total mass and density.',feedback:'Those values improve the volume estimate. Many different groove shapes can have the same volume.'},
        {text:'A spatial surface profile relative to an unworn datum, with sufficient coverage and resolution.',feedback:'Peak depth depends on how volume loss is distributed over the surface.'},
        {text:'The average sliding speed and total number of cycles.',feedback:'Exposure data help interpret wear rate but cannot locate a local depth maximum.'},
        {text:'The total nominal contact area divided by the final mass loss.',feedback:'An average based on total area cannot recover a localized maximum and this ratio is dimensionally unsuitable.'},
      ],
      hint:'Contrast an integrated volume with a local maximum of a height field.',
      solution:[
        {text:'If local removal is d(x,y), the volume gives only an integral.',math:String.raw`V=\int_A d(x,y)\,dA`},
        {text:'Record the height field or validated profiles referenced to an unworn surface. Report spatial coverage because a narrow groove may fall between traces.'},
      ],
      check:'Uniform removal would give depth V/A everywhere. The observed localization contradicts that simplification.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Eight classroom specimens enter a lifetime study together. One fails at 10 h, two are independently right censored at 12 h, two fail together at 20 h, and all others are still observed without failure at 25 h. Find the Kaplan–Meier survival estimate immediately after 20 h as a percentage.',
      label:'Estimated survival', unit:'%', value:52.5, abs:0.005,
      slips:[
        {value:62.5,feedback:'This uses a fixed denominator of eight for all events and treats the two censored specimens as known survivors through 20 h.'},
        {value:37.5,feedback:'This effectively removes censored specimens as failures. Censoring changes later risk sets without its own survival drop.'},
      ],
      hint:'Construct the at-risk counts immediately before each distinct failure time.',
      solution:[
        {text:'The first failure has risk set eight. After one failure and two intervening censors, five specimens remain at risk.',math:String.raw`\widehat S(20)=(1-1/8)(1-2/5)`},
        {text:'Multiply the conditional proportions.',math:String.raw`100\widehat S(20)=100(7/8)(3/5)=52.5\%`},
      ],
      check:'Survival is flat at 12 h even though two specimens leave observation. Three remain under observation after the 20 h failures.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A synthetic lifetime model for repeated actuator tests has Weibull survival as given, with t in hours. Find the time by which 10% of the population is predicted to have reached the endpoint.',
      math:String.raw`S(t)=\exp[-(t/1000)^2]`,
      label:'B10 time', unit:'h', value:1000*Math.sqrt(-Math.log(.90)), abs:0.1,
      slips:[
        {value:1000*Math.sqrt(-Math.log(.10)),feedback:'This sets survival to 10%. For the 10% failure quantile use 90% survival.'},
        {value:1000,feedback:'The scale parameter corresponds to survival of exp(−1), not to a 10% failure fraction.'},
      ],
      hint:'Convert the requested failure fraction to survival and take natural logarithms.',
      solution:[
        {text:'At B10 the model survival is 0.90.',math:String.raw`e^{-(t/1000)^2}=0.90\quad\Rightarrow\quad(t/1000)^2=-\ln0.90`},
        {text:'Choose the nonnegative time.',math:String.raw`t=1000\sqrt{-\ln0.90}=324.59\ \mathrm h`},
      ],
      check:'This is a population quantile under the supplied fit, not an individual guaranteed lifetime.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A cycle counter was reset after a technician observed visible fretting. The only surviving direct count covers the 4200 verified loaded cycles since reset. A shift summary lists at most 8000 possible cycles before reset but supplies no engagement record. Which total is supported without assuming all possible cycles were loaded?',
      correct:0,
      options:[
        {text:'From 4200 to 12 200 loaded cycles, with the pre-reset portion unresolved.',feedback:'The surviving count and the upper opportunity limit bound the exposure under that explicit convention.'},
        {text:'Exactly 12 200 because all available cycles should be counted as applied.',feedback:'A possible pre-reset cycle need not have loaded the specimen.'},
        {text:'Exactly 4200 because the counter reset removed prior exposure.',feedback:'Resetting a display does not reverse a physical history.'},
        {text:'Exactly 8200 because an unobserved count should be replaced by half its upper bound.',feedback:'The midpoint would require an additional modeling assumption. It is not an observed total.'},
      ],
      hint:'Write a bound for the missing interval and state what the retained counter measures.',
      solution:[
        {text:'Take the retained 4200 as verified loaded cycles. The missing engaged count cannot exceed the 8000 possible opportunities and has no supplied positive lower bound.'},
        {text:'Adding interval endpoints gives a bounded total from 4200 to 12 200 cycles. Preserve the distinction between possible and verified exposure.'},
      ],
      check:'A shift-level opportunity count cannot identify when visible fretting began or how severe each load was.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A simulated test fixture reports a valid reading when at least two of three identical independent channels work throughout one mission. Each succeeds with probability 0.92. Assume a perfect voting element and no shared failure events. Find mission success as a percentage.',
      label:'Mission success', unit:'%', value:100*(3*.92**2*.08+.92**3), abs:0.002,
      slips:[
        {value:100*.92**3,feedback:'All three succeeding is sufficient but unnecessary. Include exactly two surviving channels.'},
        {value:100*(1-.08**3),feedback:'This credits cases with only one surviving channel. The vote requires two.'},
      ],
      hint:'Count exactly two successes and three successes as mutually exclusive events.',
      solution:[
        {text:'Choose which one of the three fails, then add the all-working case.',math:String.raw`R=3(0.92)^2(0.08)+(0.92)^3`},
        {text:'Express the probability as a percentage.',math:String.raw`100R=98.1824\%`},
      ],
      check:'The complementary event requires two or three failures and has probability 1.8176%.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A synthetic overload reconstruction uses two parallel strips carrying a total 18 kN. Matched strain readings indicate that strip A carries 65% of the load. Its original cross section was 60 mm² and damage has removed 15 mm² of load-bearing area. Estimate A’s tensile stress averaged over its remaining area.',
      label:'Stress in A', unit:'MPa', value:260, abs:0.05,
      slips:[
        {value:200,feedback:'Equal sharing would give 9 kN to A, but the strain evidence assigns a larger share.'},
        {value:195,feedback:'This uses A’s original area. The mapped loss reduces the load-bearing area by 15 mm².'},
      ],
      hint:'Keep load sharing and area loss as separate measured inputs.',
      solution:[
        {text:'The force on A and its remaining area are',math:String.raw`P_A=0.65(18000)=11700\ \mathrm N,\quad A_A=60-15=45\ \mathrm{mm^2}`},
        {text:'Compute the local section average.',math:String.raw`\sigma_A=11700/45=260\ \mathrm{MPa}`},
      ],
      check:'The remaining 6.3 kN acts on B. A complete pair of strain estimates should reconcile with the original total load.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A proposed countermeasure narrows a stress concentration. In eight matched virtual specimens, seven show a lower local strain range than their original versions. An earlier pilot used a different endpoint, complete fracture within a fixed mission. Which statement best separates the available evidence?',
      correct:3,
      options:[
        {text:'The countermeasure has demonstrated a one-in-eight mission failure probability.',feedback:'A comparison of matched strain outcomes is not a count of mission failures.'},
        {text:'The countermeasure has no evidence because the eight results do not directly count fractures.',feedback:'The paired measurements can inform the proposed strain mechanism, even if they cannot establish mission reliability.'},
        {text:'The one unfavorable pair must be removed because the design should reduce strain.',feedback:'An unfavorable comparison is part of the observed evidence and should be retained and investigated.'},
        {text:'The paired results inform the strain mechanism. A separate representative mission trial is needed to estimate the fracture endpoint.',feedback:'The outcome, exposure and sampling plan must match the reliability claim.'},
      ],
      hint:'Name the measured response in the pair comparison and the event in the mission definition.',
      solution:[
        {text:'The comparison can test a directional strain change if pairing and conditions are appropriate. Preserve all eight differences and their magnitudes.'},
        {text:'A mission failure probability needs a representative set of observations using the specified fracture endpoint and a stated handling of incomplete records.'},
      ],
      check:'A better local response can support a mechanism hypothesis without validating the complete reliability claim.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'For a virtual opening-load coupon, the geometry factor is 1.15 and edge depth 3.0 mm. Minimum and maximum nominal tensile stresses are 40 and 200 MPa. Find the maximum mode I intensity, using the constant factor for this fixed depth.',
      math:String.raw`K_I=Y\sigma\sqrt{\pi a}`,
      label:'Maximum intensity', unit:'MPa·√m', value:1.15*200*Math.sqrt(Math.PI*.003), abs:0.01,
      slips:[
        {value:1.15*160*Math.sqrt(Math.PI*.003),feedback:'That is the intensity range for growth. The maximum uses the full peak tensile stress.'},
        {value:1.15*120*Math.sqrt(Math.PI*.003),feedback:'This is intensity at mean stress. The upper endpoint is 200 MPa.'},
      ],
      hint:'Identify whether the question is asking for the peak or the difference between endpoints.',
      solution:[
        {text:'Use the edge depth directly in meters.',math:String.raw`K_{\max}=1.15(200)\sqrt{\pi(0.003)}`},
        {text:'The peak is approximately 22.329 MPa·√m. The same factor at minimum load gives one fifth of that value.'},
      ],
      check:'Subtracting the minimum gives a smaller cyclic range. These two intensity quantities serve distinct screening questions.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A failed classroom flexure has a broad region consistent with progressive cracking and a small final ligament. A synchronized record captures a load transient during final separation but does not extend to the apparent origin. Which evidence statement should an independent reviewer retain?',
      correct:1,
      options:[
        {text:'The transient proves the flexure was intact until that instant.',feedback:'A terminal record cannot exclude earlier progressive damage, especially given the mapped region.'},
        {text:'The transient may explain final separation of a weakened section. Evidence about the origin and earlier growth must be evaluated separately.',feedback:'The surface and timing record can support different stages of the account without identifying one unique cause.'},
        {text:'The progressive region proves the terminal transient had no effect.',feedback:'An earlier crack and a later triggering load are compatible. The terminal condition deserves its own check.'},
        {text:'Use the final force on the original gross area as a complete explanation.',feedback:'Gross-area stress omits the mapped reduction in load-bearing section.'},
      ],
      hint:'Divide the chronology into initiation, stable extension and terminal separation.',
      solution:[
        {text:'The surface suggests prior growth. The load trace covers only the last event, leaving earlier timing and initiation uncertain.'},
        {text:'Test the terminal demand against the remaining ligament with uncertainty. Seek earlier exposure and origin evidence independently before claiming causation.'},
      ],
      check:'A coherent report can retain more than one contributing factor and state exactly which observations distinguish them.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A virtual elastic specimen has an initial compliance of 0.25 mm/kN and carries 4.0 kN. Grips hold the initial displacement fixed as compliance increases to 0.40 mm/kN. Neglect machine compliance. Find the decrease in stored elastic energy in joules.',
      label:'Released energy', unit:'J', value:0.75, abs:0.001,
      slips:[
        {value:1.2,feedback:'This corresponds to a constant-force compliance change. Fixed grips cause the load to fall.'},
        {value:1.25,feedback:'That is the final stored energy. The problem asks for the amount lost since the initial state.'},
      ],
      hint:'Compute the common fixed displacement and the two corresponding load levels.',
      solution:[
        {text:'Initial displacement is 1.0 mm, so the final force falls to 2.5 kN.',math:String.raw`\delta=4(0.25)=1,\qquad P_f=1/0.40=2.5`},
        {text:'Use one half force times displacement at each state.',math:String.raw`U_i-U_f=(4-2.5)(1.0)/2=0.75\ \mathrm{kN\,mm}=0.75\ \mathrm J`},
      ],
      check:'At fixed grips external work during the change is zero. Stored elastic energy decreases from 2 J to 1.25 J.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two repeated inspections look for the same unchanging flaw. In this population 10% of flaw locations are inaccessible to both inspections. All remaining flaws are detected with certainty in either pass. Given that a flaw is present, what is the probability that both inspections miss it?',
      correct:2,
      options:[
        {text:'1%, by multiplying the single-pass miss probabilities.',feedback:'The same inaccessible location affects both passes, so the misses are not conditionally independent under the stated population.'},
        {text:'20%, by adding the two individual miss probabilities.',feedback:'The inaccessible group is the same group in each pass. Adding it twice overcounts.'},
        {text:'10%, because both passes miss exactly the same inaccessible subset.',feedback:'Repeating an identical coverage pattern adds no access to a previously hidden location.'},
        {text:'0%, because at least one inspection must detect every existing flaw.',feedback:'The explicitly inaccessible subset remains hidden in both passes.'},
      ],
      hint:'Condition on whether the actual flaw location is accessible, then evaluate both passes.',
      solution:[
        {text:'Inside the inaccessible group, both-miss probability is one. Outside it, both-miss probability is zero.',math:String.raw`P(M_1\cap M_2\mid D)=0.10(1)+0.90(0)=0.10`},
        {text:'Changing inspection geometry or access would need its own detection evidence. Repetition of this scheme cannot lower the shared miss term.'},
      ],
      check:'The answer is conditional on a present flaw. It is distinct from the fraction of all inspected parts carrying missed flaws.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A cyclic stress record spans −45 to +135 MPa. A classroom fatigue correction uses observed amplitude directly and the relation below with strength parameter S = 450 MPa. No other corrections are applied. Find the equivalent fully reversed amplitude.',
      math:String.raw`S_{\rm eq}=\sigma_a/(1-\sigma_m/S)`,
      label:'Equivalent stress', unit:'MPa', value:100, abs:0.01,
      slips:[
        {value:90,feedback:'This is the observed amplitude. The positive mean increases the specified equivalent amplitude.'},
        {value:200,feedback:'This uses full range in the numerator. The amplitude is half the difference of the signed extrema.'},
      ],
      hint:'Calculate the midpoint and half-range from the same signed measurements.',
      solution:[
        {text:'Obtain the two cycle properties.',math:String.raw`\sigma_m=(135-45)/2=45,\qquad\sigma_a=(135+45)/2=90\ \mathrm{MPa}`},
        {text:'Use the assigned finite-strength parameter.',math:String.raw`S_{\rm eq}=90/(1-45/450)=100\ \mathrm{MPa}`},
      ],
      check:'The correction increases the observed amplitude by about 11%. The assumed relation alone supplies no endpoint life.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'For a mild sliding-wear model the dimensionless coefficient is 2 × 10⁻⁵, normal load 100 N, sliding distance 3000 m and hardness 1.5 GPa. The removed volume is assumed uniform over 200 mm². Calculate the average depth lost in micrometers.',
      math:String.raw`V=kWs/H`,
      label:'Mean depth loss', unit:'μm', value:20, abs:0.02,
      slips:[
        {value:4,feedback:'This is the volume in cubic millimeters. Divide by the worn area before converting depth.'},
        {value:0.02,feedback:'This numerical depth is in millimeters. Convert to micrometers or submit the explicit unit.'},
      ],
      hint:'Compute the wear volume in cubic meters, then divide by the corresponding area in square meters.',
      solution:[
        {text:'The removed volume is',math:String.raw`V=(2\cdot10^{-5})(100)(3000)/(1.5\cdot10^9)=4\cdot10^{-9}\ \mathrm{m^3}`},
        {text:'Convert 200 mm² to 0.0002 m².',math:String.raw`d=V/A=2\cdot10^{-5}\ \mathrm m=20\ \mu\mathrm m`},
      ],
      check:'The removed volume is 4 mm³. A localized groove could have a much greater peak depth for that same volume.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Under fully reversed loading, a supplied strain–life model uses σ′f/E = 0.004, ε′f = 0.12, b = −0.10 and c = −0.60. At N_f = 450 cycles, which contribution to strain amplitude is larger?',
      math:String.raw`\varepsilon_a=(\sigma_f'/E)(2N_f)^b+\varepsilon_f'(2N_f)^c`,
      correct:0,
      options:[
        {text:'The contributions are equal at this endpoint.',feedback:'Their ratio is 30 divided by the square root of 900, which equals one.'},
        {text:'The plastic term is about 1.41 times larger.',feedback:'This uses N_f in place of the specified reversal count 2N_f.'},
        {text:'The elastic term is 30 times larger.',feedback:'The coefficient ratio alone omits the different powers of reversal count.'},
        {text:'The plastic term is 30 times larger.',feedback:'The plastic coefficient is larger but its more negative exponent makes the term decay faster.'},
      ],
      hint:'Divide the plastic contribution by the elastic one. Combine powers of the same reversal count.',
      solution:[
        {text:'The ratio is independent of absolute strain units.',math:String.raw`\frac{\varepsilon_{a,p}}{\varepsilon_{a,e}}=\frac{0.12}{0.004}(2N_f)^{-0.60+0.10}`},
        {text:'There are 900 reversals at 450 cycles.',math:String.raw`30/\sqrt{900}=1`},
      ],
      check:'At a larger reversal count the plastic share decreases relative to the elastic share under this assigned model.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Under an assigned constant-hazard model three specimens fail at 40, 70 and 90 h. Two others are independently right censored at 100 h each. All exposures begin at zero. Use the maximum-likelihood estimate of the exponential rate and find the predicted mean lifetime.',
      label:'Fitted mean', unit:'h', value:400/3, abs:0.1,
      slips:[
        {value:200/3,feedback:'This averages only the failures and omits the 200 observed hours without failure from censored tests.'},
        {value:80,feedback:'This divides total exposure by all five specimens. The fitted rate counts failures in the numerator.'},
      ],
      hint:'Use observed exposure from every specimen but count only failure events for the fitted hazard.',
      solution:[
        {text:'The complete observed time totals 400 specimen-hours and three failures.',math:String.raw`\widehat\lambda=3/(40+70+90+100+100)=0.0075\ \mathrm{h^{-1}}`},
        {text:'Invert the rate for the exponential mean.',math:String.raw`\widehat E[T]=1/\widehat\lambda=133.33\ \mathrm h`},
      ],
      check:'An estimated mean beyond the longest observation is possible under this parametric model. That extrapolation depends on the constant-hazard assumption.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An educational growth calibration follows da/dN = C(ΔK)³ with fixed C and a valid intensity range from 6 to 18 MPa·√m. Two conditions at the same crack length and stress ratio have ranges 10 and 15 MPa·√m. What is the ratio of the second instantaneous growth rate to the first?',
      label:'Rate ratio', unit:'', value:3.375, abs:0.001,
      slips:[
        {value:1.5,feedback:'This is the ratio of intensity ranges. Apply the exponent in the calibrated law.'},
        {value:1/3.375,feedback:'This is the reciprocal rate ratio, which instead compares incremental times per equal small advance.'},
      ],
      hint:'Take the quotient before substituting either intensity range. The common fitted coefficient cancels.',
      solution:[
        {text:'Both range values lie inside the calibration interval.',math:String.raw`\frac{(da/dN)_2}{(da/dN)_1}=(15/10)^3`},
        {text:'The second rate is 3.375 times the first at this crack length.'},
      ],
      check:'An instantaneous rate ratio alone does not establish total time to a different crack length under changing geometry or duty.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two Weibull fits use the same scale η but have shapes 0.7 and 2.0. Which comparison follows from the supplied hazard relation for t > 0?',
      math:String.raw`h(t)=\frac{\beta}{\eta}(t/\eta)^{\beta-1}`,
      correct:3,
      options:[
        {text:'Both have constant hazard because scale is the same.',feedback:'Constant hazard requires shape one, independent of the value of scale.'},
        {text:'The shape 0.7 curve increases and the shape 2.0 curve decreases.',feedback:'The powers of time are −0.3 and +1 respectively, giving the opposite directions.'},
        {text:'Both hazards are zero at the scale age because survival is exp(−1) there.',feedback:'At t = η, the hazard equals β/η and is positive for either shape.'},
        {text:'The shape 0.7 hazard decreases and the shape 2.0 hazard increases.',feedback:'The sign of the time exponent β − 1 determines whether hazard rises or falls.'},
      ],
      hint:'Focus on the exponent of t in the hazard and keep the scale positive.',
      solution:[
        {text:'For β = 0.7, hazard is proportional to t⁻⁰·³. For β = 2 the power is positive one.'},
        {text:'Both survivals equal exp(−1) at the common scale, while the instantaneous hazard there differs between the fits.'},
      ],
      check:'A declining hazard describes the surviving population under the fitted model. It does not imply an individual damaged specimen repairs itself.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'In a synthetic display mechanism a given mission triggers a loss-of-position event with probability 0.08. Conditional on a trigger, an alarm detects it with probability 0.90. Conditional on detection, a response averts the consequence with probability 0.75. Every uncontrolled trigger leads to that consequence, and there are no other paths. Find the residual consequence probability as a percentage.',
      label:'Residual probability', unit:'%', value:2.6, abs:0.005,
      slips:[
        {value:0.8,feedback:'This counts undetected triggers alone. A detected trigger can still have an unsuccessful response.'},
        {value:5.4,feedback:'This is the probability of a successfully controlled trigger. Subtract it from the trigger probability.'},
      ],
      hint:'Split the event into undetected triggers and detected triggers for which the response fails.',
      solution:[
        {text:'The uncontrolled fraction among triggers is',math:String.raw`P(C\mid T)=0.10+0.90(0.25)=0.325`},
        {text:'Multiply by the probability of a trigger.',math:String.raw`100P(C)=100(0.08)(0.325)=2.60\%`},
      ],
      check:'The 2.6% uncontrolled and 5.4% controlled branches add to the 8% trigger probability. Assignment of conditional rates avoids assuming independence.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A simulated coupon record bounds initial edge depth between 0.8 and 1.0 mm and the final measured depth is 3.0 mm. The calibrated growth rate cannot exceed 0.10 μm per cycle up to 1.8 mm and 0.24 μm per cycle from 1.8 to 3.0 mm. Assume monotone continuous growth and unchanged duty. What lower bound on the number of cycles follows from the size and rate bounds alone?',
      label:'Minimum compatible cycles', unit:'cycles', value:13000, abs:0,
      slips:[
        {value:15000,feedback:'This starts at 0.8 mm. The largest allowed initial depth permits less growth and a shorter interval.'},
        {value:8334,feedback:'Even rounding up, using 0.24 μm per cycle over the entire 2 mm would miss the lower rate limit before 1.8 mm.'},
      ],
      hint:'Use the largest compatible initial depth and the fastest allowed rate in each interval to obtain a lower time bound.',
      solution:[
        {text:'The smallest required advances are 800 and 1200 μm across the two ranges.',math:String.raw`N_1\ge800/0.10=8000,\qquad N_2\ge1200/0.24=5000`},
        {text:'Add the separate bounds.',math:String.raw`N\ge8000+5000=13000\ \mathrm{cycles}`},
      ],
      check:'A shorter verified record would question the assigned depth bounds, growth model or duty. These data alone would not establish which assumption failed.',
    }},
  ],
} satisfies Assessment
