import figures03 from '../figures/returns/fracture/03'
import figures10 from '../figures/returns/fracture/10'
import {discrete} from '../discrete'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:4, objective:"Reconstruct event order after separating common clock offsets from channel-specific delays.",
    checks:[
      decide("A laboratory log stamps a load drop at 810 ms and a switch edge at 816 ms on one clock. The load channel delay lies between 2 and 6 ms and the switch channel delay between 6 and 12 ms. Any delay pairing is possible. Which physical event occurred first?", [
          ["The load drop, because its timestamp is earlier.","The switch channel could add enough delay to reverse the apparent order."],
          ["The switch edge, because its delay is greater.","A greater delay need not be greater by the six milliseconds needed to reverse this order."],
          ["The order is unresolved.","After subtracting delays, the possible event intervals overlap and permit both orders."],
        ], 2, "Subtract the largest and smallest delay separately from each timestamp.", [
          text("The physical load drop lies between 804 and 808 ms. The switch edge lies between 804 and 810 ms on the same time basis."),
          text("Pairs such as (804, 810) and (808, 804) ms reverse which event leads. The recorder times alone cannot settle chronology."),
        ], "A common constant clock offset would move both intervals together without separating them."),
      {...numerical("In a bench test, channel B is stamped 19 ms after channel A. Both use the same constant clock offset. A’s delay lies in [4, 7] ms and B’s in [10, 15] ms, with all combinations possible. What is the smallest possible signed physical time difference B minus A?",
        "Minimum separation", "ms", 8, 0,
        "Write the timestamp difference as the true interval plus the difference of channel delays.", [
          text("Subtract B’s delay and add A’s delay to recover the true B-minus-A interval. The shared clock offset cancels."),
          text("The smallest value uses B’s longest delay and A’s shortest, giving 19 − 15 + 4 = 8 ms."),
        ],
        "A positive lower bound establishes the order under this timing model. It does not by itself establish causation.",
        [[4, "This removes B’s delay while leaving A’s timestamp uncorrected. The reference event also occurs before its stamp."]]),context:"specified limit",
        limitFeedback:{
          below:"Even the largest permitted excess delay on B cannot make the events that close. Compare B’s maximum delay with A’s minimum.",
          above:"A smaller gap is possible. Subtract each channel delay from its timestamp before minimizing the true difference.",
        }},
    ]
  },
  {
    week:"02", anchor:3, objective:"Use the remaining projected ligament for a final-event stress estimate and limit any inference about initiation.",
    checks:[
      numerical("A fractured coupon had an original projected area of 96 mm². Mapping suggests 60 to 72 mm² had stopped carrying tension before final separation. At that event an axial load between 6.0 and 7.2 kN crossed the remaining ligament. Assuming independent bounds, what is the smallest possible nominal ligament stress?",
        "Minimum stress", "MPa", 6000/36, .02,
        "Choose the largest remaining area together with the smallest tensile force.", [
          text("The remaining area ranges from 96 − 72 = 24 to 96 − 60 = 36 mm². The largest area minimizes nominal stress at a given force."),
          text("Use 6000 N over 36 mm². The lower bound is about 166.67 MPa."),
        ], "This is an average over an estimated load-carrying projection. It cannot resolve a crack-tip peak or the initiating mechanism.",
        [[250, "The smallest ligament raises stress. The lower bound requires the largest permitted load-carrying area."]]),
      decide("A specimen shows a large progressive extension region and a small final region with dimples. Only the final region could transmit the last tensile load. What does a high stress computed on that remaining area support?", [
          ["The last ligament could have overloaded after prior growth.","The shrinking load path can raise nominal stress enough to explain the final event without explaining initiation."],
          ["The original section must have overloaded before any growth.","A stress based on the small final ligament cannot be assigned to the intact cross section."],
          ["Every microscopic mark represents one complete service cycle.","A final-load calculation has no direct correspondence to the number of earlier loading cycles."],
        ], 0, "Separate what the denominator represents at the last event from its value at the start.", [
          text("Growth reduces the load-carrying area. A force below the intact-section overload demand can still overload the remaining ligament."),
          text("The evidence supports a possible final overload following extension. Initiation history and cycle counting need independent evidence."),
        ], "At fixed load, reducing the remaining area by half doubles the nominal ligament stress."),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:1, objective:"Keep the crack-size convention paired with the geometry factor when inverting a stress-intensity relation.",
    checks:[
      decide("A wide-sheet calibration uses a half-length a for a central through crack of total length 2a. Someone substitutes the full measured tip-to-tip length for a in K = Yσ√(πa) without changing Y or remote tension. What factor multiplies the correct K?", [
          ["Two","Doubling the size acts inside the square root."],
          ["√2","The incorrect length doubles the radicand while all outside factors are unchanged."],
          ["One half","The size entered was larger, so this error increases the computed intensity."],
        ], 1, "Form a ratio of the two square-root expressions.", [
          text("With identical remote stress and geometry factor the only ratio is √(2a)/√a."),
          text("It equals √2. The discrepancy comes from the definition of the geometric input."),
        ], "An alternative full-length convention would need a factor reduced by √2 to reproduce the same result."),
      numerical("An ideal wide sheet has a central through crack. A mode I calibration gives K = 14 MPa·√m at remote tension 100 MPa with Y = 1 and a equal to half the total crack length. Infer the full tip-to-tip length in millimeters.",
        "Full length", "mm", 2000*(14/100)**2/Math.PI, .003,
        "Solve for the half-length using meters before converting to the reported full length.", [
          text("The intensity equation gives a = (14/100)²/π m, about 0.006239 m."),
          text("The total length is twice that value, approximately 12.478 mm."),
        ], "Returning half the quoted length in meters to the calibration recovers 14 MPa·√m.",
        [[1000*(14/100)**2/Math.PI, "This is the inferred half-length in millimeters. The requested measurement spans both tips."]]),
    ]
  },
  {
    week:"04", anchor:2, objective:"Match the elastic energy-release relation to the specified constraint state before comparing intensities.",
    checks:[
      numerical("In a plane-strain coupon model the total elastic energy release rate is 1695 J/m². An independent mode separation attributes 195 J/m² to shear and all remaining release to opening. The solid is isotropic with E = 150 GPa and ν = 0.25. Under small-scale yielding, find the positive mode I stress intensity.",
        "Opening intensity", "MPa·√m", 15.491933384829668, 0.002,
        "Isolate the opening share before applying the plane-strain relation.", [
          text("The opening contribution is 1695 − 195 = 1500 J/m²."),
          text("Plane strain gives E′ = E/(1 − ν²) = 160 GPa. Use this modulus with the mode I release alone."),
          text("With SI inputs the square root has units Pa·√m.", String.raw`K_I=\sqrt{(160\times10^9)(1500)}\ \mathrm{Pa}\sqrt{\mathrm m}\approx15.492\ \mathrm{MPa}\sqrt{\mathrm m}`),
        ],
        "Squaring the unrounded opening intensity and dividing by E′ returns 1500 J/m². The other 195 J/m² remains assigned to shear.",
        [[16.46815108019112, "This assigns the entire measured release to opening. The supplied separation attributes some of it to shear."]]),
      decide("A small coupon shows substantial nonlinear deformation and stable tearing before peak load. A linear elastic calculation produces a number with units MPa·√m. What is needed before labeling it a valid plane-strain toughness?", [
          ["Only the calculated number and crack length","Dimensions and crack geometry do not demonstrate that deformation or specimen size meets validity conditions."],
          ["A larger load to make the number more reproducible","Increasing load can enlarge nonlinear deformation and cannot establish the required constraint by itself."],
          ["Evidence that the method, size and deformation limits apply","The recorded nonlinearity calls the elastic interpretation into question. Report the evidence and check the test’s validity conditions."],
        ], 2, "Separate calculating a load-dependent intensity from qualifying it as a material property.", [
          text("The same units appear in a driving-force calculation and a qualifying toughness result. They carry different evidentiary requirements."),
          text("Document crack geometry, size, constraint and the deformation history against the selected method. If those assumptions fail, a different characterization may be needed."),
        ], "Repeating an invalid reduction precisely would still leave the property claim unsupported."),
    ]
  },
  {
    week:"05", anchor:4, objective:"Apply notch and mean-stress corrections only on the basis used to construct the fatigue curve.",
    checks:[
      numerical("A nominal stress cycle has extrema +50 and +210 MPa. A constant residual stress R shifts the mean directly. Apply a fatigue factor of 1.75 to nominal amplitude only. A classroom Goodman model gives fully reversed equivalent amplitude 224 MPa for ultimate strength 640 MPa. Find R, positive in tension. Assume elastic response, no relaxation and a positive Goodman denominator.",
        "Residual stress", "MPa", 110, 0.01,
        "Take the half-range before adding any residual stress. Recover the effective tensile mean from the equivalent amplitude.", [
          text("The nominal amplitude is (210 − 50)/2 = 80 MPa and the nominal mean is 130 MPa. The notch-adjusted amplitude is 1.75 × 80 = 140 MPa."),
          text("Invert the specified mean-stress correction.", String.raw`224=\frac{140}{1-(130+R)/640},\qquad 130+R=240\quad(\mathrm{MPa})`),
          text("The residual stress is 240 − 130 = +110 MPa."),
        ],
        "Adding the residual shifts the endpoints to +160 and +320 MPa without changing their range. The corrected amplitude 140 MPa divided by 1 − 240/640 recovers 224 MPa.",
        [[240, "This is the effective mean. Subtract the cycle’s original midpoint to isolate the residual stress."]]),
      decide("A fatigue database uses nominal section amplitudes measured on the same notched geometry at the same operating stress ratio as the proposed comparison. Which use avoids counting these effects twice?", [
          ["Apply the notch factor once more to nominal amplitude.","The notched specimens already carry the geometry effect on this nominal-stress basis."],
          ["Convert the operating cycle to fully reversed and enter the original curve.","The experimental curve is already at the operating ratio. A fully reversed comparison would require a different reference."],
          ["Use matched nominal amplitudes and check other transfer conditions.","The curve includes the notch and stress ratio. Material, surface, environment and endpoint still need to match."],
        ], 2, "Identify what was already present in the specimens and their plotted stress variable.", [
          text("The empirical relation maps nominal loading to life for this notch and stress ratio. Reapplying either correction would shift the point away from the measured basis."),
          text("Keep the original convention. Review unrepresented differences and data range before drawing a life inference."),
        ], "A smooth, fully reversed reference could require both corrections under a separately specified model."),
    ]
  },
  {
    week:"06", anchor:4, objective:"Carry prior exposure into the remaining number of whole duty blocks under a linear damage screen.",
    checks:[
      decide("An illustrative Miner model uses fixed lives for two load levels. A test repeats exactly the same cycle counts but moves every high cycle to the beginning. What does agreement in the calculated damage sum demonstrate?", [
          ["Only that this calculation ignores the order.","The sum uses counts divided by fixed lives. Material response can retain sequence effects that the sum lacks."],
          ["Actual initiation life is unchanged.","The model contains no interaction term that could establish this for a physical specimen."],
          ["The highest load must dominate the damage.","A rare high cycle and a frequent lower cycle can contribute in either order of magnitude."],
        ], 0, "Write each contribution with its count and life, then reorder the terms.", [
          text("The two counts and the two life values are unchanged. Reordering cannot change their sum."),
          text("This invariance follows from the calculation. Compare matched sequence trials to investigate whether the material exhibits the same invariance."),
        ], "Equal damage under the model is compatible with different measured outcomes after overload or residual-stress changes."),
      discrete(numerical("A laboratory damage index is already 0.31. Each repeated block contains 80 cycles with reference life 4000 cycles and 450 cycles with reference life 15000 cycles. Using a fixed linear sum, how many further whole blocks can finish with calculated index at most 1.00?",
        "Whole blocks", "", 13, .01,
        "Find the unused damage budget before dividing by the block contribution.", [
          text("Each block adds 80/4000 + 450/15000 = 0.050. The model has 1.00 − 0.31 = 0.69 remaining."),
          text("The ratio is 13.8 blocks. Only 13 complete blocks fit the stated arithmetic screen."),
        ], "The indices after 13 and 14 blocks are 0.96 and 1.01. This calculation alone cannot qualify an operating interval.",
        [[14, "Rounding to the nearest block gives 14, which takes the index past the specified limit."]]),{count:['block','blocks']}),
    ]
  },
  {
    week:"07", anchor:4, objective:"Integrate the change in crack-growth rate with size instead of extending an initial slope throughout the interval.",
    checks:[
      numerical("Within one synthetic calibration interval, crack depth a grows according to the law below. Use this fit only between 1 and 4 mm with constant test conditions. Estimate the number of cycles for that growth.",
        "Cycles", "load cycles", 5000, .1,
        "Integrate reciprocal growth rate with respect to depth, using the numerical depth in millimeters.", [
          text("Let x = a/(1 mm). The incremental count is 5000 x to the power −3/2 times dx."),
          text("Integrate between the supplied depths.", String.raw`N=5000\int_1^4 x^{-3/2}\,dx=10000(1-1/2)=5000`),
        ], "The rate increases eightfold. Holding the small initial rate throughout would overestimate the count.",
        [[15000, "Dividing 3 mm by the initial rate freezes a quantity that increases with depth. Integrate the varying reciprocal rate."]], String.raw`\frac{da}{dN}=0.0002\left(\frac{a}{1\ \mathrm{mm}}\right)^{3/2}\frac{\mathrm{mm}}{\mathrm{cycle}}`),
      decide("A Paris fit has positive exponent three at a specified stress ratio. A proposed test begins inside its calibrated intensity-range interval and finishes above it. What does the available fit support on its own?", [
          ["Extending the same slope until final fracture","The fitted regime does not establish the response outside its verified range."],
          ["Estimating only the portion inside the calibrated interval","Use matching material and test conditions for that portion. The later regime needs independent evidence."],
          ["Stopping all growth at the upper calibration boundary","A data boundary is not an arrest criterion. The model is silent beyond it."],
        ], 1, "Mark the path in intensity range against the endpoints of the measured data.", [
          text("A numerical growth integral requires a rate at every size it crosses. The supplied rate law is supported for only part of that path."),
          text("Report the supported contribution separately. Leave the remainder unresolved until a valid extension and endpoint criterion are provided."),
        ], "Even a smooth extrapolation does not measure the missing high-intensity behavior."),
    ]
  },
  {
    week:"08", anchor:4, objective:"Update a flaw probability after a negative inspection using prevalence and both conditional outcomes.",
    checks:[
      decide("An inspection misses 5% of relevant flaws and gives a negative result on 98% of truly clear articles. Two populations have different flaw prevalence strictly between zero and one. The stated conditional rates apply to both. Which population has greater flaw probability after a negative result?", [
          ["The lower-prevalence population","With the same test likelihoods, lower prior odds give lower posterior odds."],
          ["Both are identical at 5%.","Five percent is the probability of a negative result given a flaw. It does not reverse the conditioning."],
          ["The higher-prevalence population","A negative report multiplies both sets of prior odds by the same factor greater than zero, preserving their order."],
        ], 2, "Count flawed negatives and all negatives in each population.", [
          text("A negative report multiplies prior flaw odds by the common factor 0.05/0.98. This reduces the odds in both populations."),
          text("Multiplication by a positive constant preserves the prior ordering. The higher-prevalence population retains greater residual odds."),
        ], "As prior prevalence tends to zero the residual probability also tends to zero with these fixed rates."),
      numerical("In a synthetic reference population 10% have a specified flaw. The inspection detects 90% of flawed articles and produces false calls on 5% of clear articles. Assuming these conditional probabilities apply, what percentage of negative reports concern a flawed article?",
        "Flawed among negative reports", "%", 100*10/865, .003,
        "Use 1000 articles and keep the negative reports from both populations.", [
          text("Of 100 flawed articles, 10 give a negative. Of 900 clear articles, 855 give a negative."),
          text("There are 865 negatives, of which 10 contain the specified flaw. The conditional percentage is about 1.156%."),
        ], "This lies below the initial prevalence but remains positive. One negative result cannot establish absence.",
        [[10, "This is the miss rate among flaws and happens also to equal the initial prevalence. The denominator here is all negative reports."]]),
    ]
  },
  {
    week:"09", anchor:1, objective:"Separate predicted wear volume from actual depth and account for where the loss is distributed.",
    checks:[
      numerical("A classroom wear model distributes all removed volume uniformly over the active track, with volume proportional to normal load times sliding distance divided by hardness. Trial B uses the same calibrated coefficient and distance as A. It doubles the normal load, raises hardness by 25% and doubles the worn area. If A loses a mean depth of 15 μm, find B’s predicted mean depth.",
        "Mean depth for B", "μm", 12, .005,
        "Separate the change in volume from the change in area receiving that loss.", [
          text("The predicted volume ratio is 2/1.25 = 1.6. Trial B removes more volume but spreads it across twice the area."),
          text("The depth ratio is 1.6/2 = 0.8. Multiplying the original 15 μm by 0.8 gives 12 μm."),
        ], "The load per unit track area stays unchanged. Greater hardness alone then reduces mean depth in this simplified comparison.",
        [[24, "This applies the volume ratio directly to depth, overlooking the doubled footprint."]]),
      decide("A track study reports a fixed total loss volume and a clearly identified affected area. Depths are measured along a common normal. One groove appears deeper than the rest. What follows from dividing volume by that area?", [
          ["The maximum groove depth is determined.","Many depth fields can have the same integral. Their peaks may differ."],
          ["The mean depth over that area is determined.","Integrating local depth over the footprint gives the total volume. Dividing by area supplies the spatial mean."],
          ["The minimum local depth is determined.","The same average can include an almost unworn edge or a nearly uniform field."],
        ], 1, "Compare uniform removal with a deeper strip over only part of the track.", [
          text("For depths measured along a common normal the removed volume is the area integral of local depth."),
          text("That integral fixes the mean when area is known. A peak or minimum requires spatially resolved evidence."),
        ], "A uniform-depth assumption would make the mean and maximum coincide. The visible groove gives reason to test that assumption."),
    ]
  },
  {
    drawings:figures10,
    week:"10", anchor:1, objective:"Update the risk set at failures and censoring times before estimating survival.",
    checks:[
      decide("At 40 h a surviving specimen is removed under a predetermined schedule independent of condition. No other event occurs that hour. What happens in a Kaplan–Meier estimate?", [
          ["Survival is unchanged at 40 h and the later risk set shrinks.","The specimen contributed exposure until removal. Its later status is unknown."],
          ["Survival falls at 40 h as though one failure occurred.","The record ends without an observed failure, so no failure probability is assigned at that time."],
          ["The specimen remains in the risk set through the last failure.","After removal the specimen is no longer observed and cannot contribute exposure beyond that point."],
        ], 0, "Which event times create a factor below one in the product?", [
          text("Only an observed failure reduces the product estimate. A planned censoring event supplies no failure at its timestamp."),
          text("Remove that unit from subsequent denominators. Earlier risk sets still included it."),
        ], "A later failure will be divided by a smaller risk set than if the specimen had remained under observation."),
      numerical("Twelve units start together. Three fail at 5 h. Three surviving units are independently removed at 7 h. Two more fail at 9 h. With no other events, estimate survival just after 9 h using the product-limit method.",
        "Estimated survival", "", .5, .0005,
        "Use the number still observed just before each failure time.", [
          text("At 5 h the survival factor is 9/12. At 7 h the risk set falls from nine to six without a failure."),
          text("At 9 h the factor is 4/6. Multiplying by 9/12 gives 0.50."),
        ], "Five failures among twelve starters alone do not establish survival because three units left observation before the second event.",
        [[7/12, "This subtracts only observed failures from the starting count, implicitly keeping censored units in the final risk set."]]),
    ]
  },
  {
    week:"11", anchor:2, objective:"Translate a fitted Weibull survival model into a specified quantile without mistaking the scale for a median.",
    checks:[
      numerical("A two-parameter Weibull model has shape 2 and scale 600 h. At what modeled age does survival reach one half?",
        "Median age", "h", 600*Math.sqrt(Math.log(2)), .05,
        "Set the survival function equal to one half before taking logarithms.", [
          text("For this model survival is exp[−(t/600)²]. Taking the negative logarithm of 0.5 gives ln 2."),
          text("The median is 600√(ln 2) ≈ 499.53 h."),
        ], "At the 600 h scale the survival is 1/e, below one half. The median must occur earlier.",
        [[600, "The scale sets unit cumulative hazard. It is not the age of 50% survival in this model."]]),
      decide("Two ideal Weibull populations share the same positive scale η. One has shape one and the other shape three. For an age t strictly between zero and η, which has greater modeled survival?", [
          ["The shape-one population","At a fractional age, the first power exceeds the third power. That produces a larger cumulative hazard."],
          ["They agree at every age because their scales match.","The common scale forces equality at η. Their cumulative hazard curves differ elsewhere."],
          ["The shape-three population","The cube of t/η is smaller than t/η in this interval, leaving a larger exponential survival."],
        ], 2, "Compare the exponents using the dimensionless age t/η.", [
          text("For 0 < x < 1, x³ < x. These are the two cumulative hazard values at the same normalized age."),
          text("Taking exp of their negatives gives exp(−x³) > exp(−x). The higher shape has greater early survival in this comparison."),
        ], "Above the common scale the ordering reverses. Neither shape gives higher survival at all ages."),
    ]
  },
  {
    week:"12", anchor:2, objective:"Bound joint loss of two alternative channels from marginal failure probabilities without assuming independence.",
    checks:[
      decide("Two algorithms inspect the same 100 labeled trials. Algorithm A misses 62 trials and B misses 55. The individual trial labels for the misses have been lost. A trial is unresolved if both miss it. What is the smallest possible number of unresolved trials?", [
          ["0 trials", "The two miss counts total more than the available number of trials. They cannot be disjoint."],
          ["17 trials", "There are only 38 trials that A did not miss. At least 17 of B’s misses must occur among A’s misses."],
          ["55 trials", "This places every B miss inside the A misses. It gives the largest possible overlap."],
        ], 1, "Try placing as many misses of B as possible outside the set of A misses.", [
          text("Of the 100 trials, 38 are outside A’s miss set. Assign B misses to all 38 before using any shared trial."),
          text("B still needs 55 − 38 = 17 misses. Assign them to distinct A misses. This construction attains the lower bound."),
        ],
        "A feasible table contains 45 A-only misses, 38 B-only misses and 17 shared misses. Its entries total 100."),
      {...numerical("Two alternative laboratory monitors have failure probabilities 0.12 and 0.07 on the same trial population. Either one working suffices. With dependence unspecified, what minimum system success percentage follows from the two marginals alone?",
        "Lower success bound", "%", 93, 0,
        "Maximize the overlap of the two failure events.", [
          text("The joint failure event cannot exceed the smaller failure probability of 0.07. This occurs when every failure of the second monitor coincides with a failure of the first."),
          text("The guaranteed lower success bound is 1 − 0.07 = 0.93 or 93%."),
        ],
        "The system must succeed whenever the more reliable monitor succeeds. Additional coverage depends on the overlap.",
        [[99.16, "This complements the product 0.12 × 0.07. The product requires an independence assumption absent here."]]),context:"specified limit",
        limitFeedback:{
          below:"The more reliable monitor alone guarantees a larger success probability. Consider what must occur for the pair to fail.",
          above:"One failure set could lie entirely inside the other. Test that dependence pattern before claiming a stronger guarantee.",
        }},
    ]
  },
  {
    week:"13", anchor:3, objective:"Evaluate matched improvement signs against the prespecified direction and account explicitly for ties.",
    checks:[
      numerical("Eight independent matched pairs compare a revised test coupon with an original. One pair ties, six favor the revision and one favors the original. A prespecified one-sided sign test discards ties. Under independent fair signs for the remaining pairs, find the probability of at least this many improvements as a percentage.",
        "One-sided probability", "%", 6.25, .002,
        "Count eligible pairs before adding the probabilities of the observed and more favorable outcomes.", [
          text("Seven pairs remain. Six or more positive signs means exactly six positives or all seven."),
          text("There are seven arrangements with one negative and one with none. The probability is 8/128 = 6.25%."),
        ], "This tail probability describes the assumed null model. It does not measure the size of an improvement or mission reliability.",
        [[100*7/128, "This includes exactly six improvements. The specified tail also includes the all-seven outcome."]]),
      decide("A matched-pair sign test assumes independent fair signs under the null and made no directional prediction. After inspecting a result with all non-tied signs favoring the original design, the team reports a one-sided improvement probability for the original. What adjustment addresses this selection?", [
          ["Evaluate both possible extreme directions.","The observed direction was selected from the data. Either all-positive or all-negative outcomes could have prompted the claim."],
          ["Discard unfavorable pairs before choosing a direction.","Selecting observations by their signs destroys the fair-sign reference comparison."],
          ["Treat the observed direction as prespecified.","Writing the direction down after seeing the signs does not make it a prior hypothesis."],
        ], 0, "Ask what would have been reported had the opposite extreme occurred.", [
          text("Without a prespecified direction both unanimous outcomes are equally extreme under independent fair signs."),
          text("Count both tails for this nondirectional comparison, state the actual selection process and preserve all eligible observations."),
        ], "A future trial can state one direction in advance if that matches its engineering question."),
    ]
  },
  {
    week:"14", anchor:4, objective:"Distinguish a conditional propagation-life change from a claim about total service life.",
    checks:[
      decide("A drive-link review predicts half as many cycles from a specified initial crack size to a specified endpoint after a load change. The model contains no initiation stage and the time to reach the initial size is unknown. What can be reported from this comparison?", [
          ["The total service life halves.","An unmodeled stage may occupy a substantial fraction of total life and can change differently."],
          ["The modeled propagation interval halves.","The calculation compares two conditional intervals with the stated size limits. Total-life inference requires additional evidence."],
          ["The number of cycles before initiation halves.","The calculation begins with an existing crack. It has no input for initiation time."],
        ], 1, "Mark the first and last events actually covered by the calculation.", [
          text("Total cycles to a given endpoint may include initiation and growth to the modeled starting size before the calculated propagation interval."),
          text("Only the interval covered by the growth equation has the stated ratio. Keep its endpoints and calibration assumptions in the report."),
        ], "If an unchanged 10000-cycle prior stage precedes growth that falls from 10000 to 5000 cycles, the total falls by one quarter."),
      numerical("A synthetic Paris model has exponent m = 3 over the entire specified crack interval. A change reduces stress range by 20% while stress ratio, geometry factor as a function of crack size, calibration and both integration endpoints remain fixed. What is the ratio of revised to original propagation cycles?",
        "Propagation cycle ratio", "", 1/.8**3, .0005,
        "Compare growth rates at the same crack size before inverting them to count cycles.", [
          text("At each common size the intensity range becomes 0.80 times its former value. The rate becomes 0.80³ = 0.512 times the former rate."),
          text("Cycles per unit extension scale with the reciprocal, so the same interval takes 1/0.512 ≈ 1.953 times as many cycles."),
        ], "The smaller driving range increases the modeled number of propagation cycles. This ratio does not include initiation or a changed final critical size.",
        [[.512, "This is the new rate divided by the old rate. At fixed endpoints, the cycle count scales inversely with rate."]]),
    ]
  },
] satisfies RecallPair[]
