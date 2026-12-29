import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 1, after: 2,
    start: {
      prompt: "One reviewer treats a longer detector delay as evidence that the event took place later. At a fixed log stamp, what actually follows when the delay estimate increases?",
      options: [
        {text: "The event time shifts earlier.", feedback: "The log stamp follows the physical event by the detection delay. A longer wait requires an earlier start."},
        {text: "The event time shifts later.", feedback: "Adding the delay predicts the stamp from the event. Here the stamp is what is known."},
        {text: "The event time stays fixed.", feedback: "A fixed stamp constrains the sum of event time and delay. It cannot independently fix each."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Treat the delays as independently bounded. Which pair of physical event times in milliseconds, current first in the pair, would challenge the order suggested by the raw stamps?",
      options: [
        {text: "(170,164).", feedback: "These times are allowed, but the current event still comes later as in the raw log."},
        {text: "(163,168).", feedback: "This reverses the order by placing the current event before its earliest possible time."},
        {text: "(164,168).", feedback: "The longest current delay and shortest displacement delay permit current to change four milliseconds earlier."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "The fixture has two possible shear planes. What evidence could distinguish equal load sharing from single-plane loading in a model that neglects bending?",
      options: [
        {text: "The total transverse force on the pin.", feedback: "Both proposed cases transmit the same 14 kN. The force sum leaves the split open."},
        {text: "The pin’s uniaxial tensile yield strength.", feedback: "Strength helps screen an assumed stress. It does not determine how the load reaches each plane."},
        {text: "A separate reaction estimate for each support.", feedback: "The individual reactions identify how much force enters each path, subject to the stated model."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Use the von Mises pure-shear criterion. If the more loaded plane carries 80% of the force, what does this imply for the nominal screen?",
      options: [
        {text: "It stays below yield because 224 MPa is less than 360 MPa.", feedback: "That compares shear to a uniaxial yield stress without converting the stress state."},
        {text: "It exceeds the screen at roughly 388 MPa equivalent.", feedback: "The plane carries 11.2 kN over 50 mm². Multiplying shear by √3 gives the equivalent value for comparison."},
        {text: "It stays at 242 MPa equivalent because the resultant is fixed.", feedback: "That value uses equal sharing. The governing plane now carries more load over the same area."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 1, after: 1,
    start: {
      prompt: "If the same wide-sheet crack doubles in total length at unchanged remote tension, what happens to opening-mode stress intensity in this approximation?",
      options: [
        {text: "It doubles.", feedback: "The length is inside the square root. A twofold stress change, rather than a twofold length change, would double intensity."},
        {text: "It scales by √2.", feedback: "The half-length doubles along with the reported total length. With fixed geometry factor the intensity scales as its square root."},
        {text: "It remains the same.", feedback: "Uniform remote tension can stay fixed while near-tip intensity changes with crack size."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A second sheet has the same geometry and is to have the same modeled intensity at 60 MPa. What tip-to-tip length would that require if the wide-sheet approximation still holds?",
      options: [
        {text: "40 mm.", feedback: "Halving stress requires four times the half-length. A 20 mm half-length corresponds to a 40 mm report."},
        {text: "20 mm.", feedback: "Doubling length raises the square-root term only by √2. That cannot offset halved stress."},
        {text: "5 mm.", feedback: "Reducing both tension and length would lower the intensity further."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 1, after: 2,
    start: {
      prompt: "For a single straight crack front and projected crack-area convention, which area increment belongs in a release rate for an advance da?",
      options: [
        {text: "Front length times da.", feedback: "A front advancing uniformly sweeps one projected strip. Forming two physical faces is already covered by this area convention."},
        {text: "Twice the front length times da.", feedback: "That counts newly exposed faces instead of the stated projected area and changes the numerical release rate."},
        {text: "Specimen surface area times da.", feedback: "That product would have units of volume. The normalization requires an increment of area."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "At unchanged load and front length, a different crack size gives twice the calibrated compliance derivative. How would the release rate compare?",
      options: [
        {text: "It would halve.", feedback: "The derivative measures how rapidly additional flexibility appears. A larger derivative releases more energy per area at the same load."},
        {text: "It would quadruple.", feedback: "The squared factor belongs to the applied load. The calibration slope appears to the first power."},
        {text: "It would double.", feedback: "The energy change per unit advance is linear in the compliance derivative at fixed load. The projected area rate stays the same."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 2, after: 1,
    start: {
      prompt: "Take the interpolation as a straight line with both stress amplitude and cycles on logarithmic axes. Which stress belongs halfway between the two life values on the plotted line?",
      options: [
        {text: "300 MPa.", feedback: "The arithmetic midpoint is centered on a linear stress axis. Here the two stress ratios must be equal."},
        {text: "250 MPa.", feedback: "This lies nearer the low-stress end on a logarithmic axis and is the query point, not the midpoint."},
        {text: "About 283 MPa.", feedback: "Equal log increments give equal ratios. The midpoint is the geometric mean of 400 and 200 MPa."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "With the fitted negative exponent of magnitude less than one, how does a small fractional amplitude increase affect predicted life near 250 MPa?",
      options: [
        {text: "Life increases by a larger fraction.", feedback: "The slope is negative, so the changes have opposite signs."},
        {text: "Life decreases by a larger fraction.", feedback: "The log slope converts a life change to a stress change. Inverting it magnifies a small fractional stress change."},
        {text: "Life decreases by a smaller fraction.", feedback: "That uses the small stress-versus-life slope directly instead of its reciprocal."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 2, after: 2,
    start: {
      prompt: "Add a constant +30 MPa to every reversal without changing their order. Which part of the closed-block interpretation changes?",
      options: [
        {text: "The ranges increase by 30 MPa.", feedback: "Each range subtracts two stress values that both increased by 30 MPa. The offset cancels."},
        {text: "The means rise by 30 MPa.", feedback: "The cycle geometry is translated. The same nested ranges remain but their mean stresses change, so the original lives need review."},
        {text: "The inner excursion disappears.", feedback: "A vertical translation preserves turning-point order and all differences."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Return to the original means and use linear damage summation. Which cycle contributes more damage to one block, and by what factor?",
      options: [
        {text: "Outer, by 25.", feedback: "Each occurs once. The reciprocal of 20000 is 25 times the reciprocal of 500000."},
        {text: "Outer, by 5.", feedback: "The amplitude ratio is five. The given single-cycle lives already encode the effect of amplitude and mean."},
        {text: "Inner, by 25.", feedback: "The longer isolated life of the inner cycle implies less damage per occurrence."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 2, after: 1,
    start: {
      prompt: "Assume constant geometry factor and stress range, with the fitted growth rate proportional to the cube of intensity range. Where should a fixed small increment of crack advance require the most cycles?",
      options: [
        {text: "Near the largest depth.", feedback: "Intensity range rises with depth. The larger rate means fewer cycles to cover an equal small distance."},
        {text: "At every depth equally.", feedback: "A fixed stress range does not fix the intensity range as the crack length changes."},
        {text: "Near the smallest depth.", feedback: "The smaller crack has the lower intensity range and hence a smaller rate of advance per cycle."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "With this cubic fit and constant geometry and stress range, how large is the final growth rate relative to the initial one when depth grows from 2 to 6 mm?",
      options: [
        {text: "Three times as large.", feedback: "That is the depth ratio. The growth law combines a square root and a cube."},
        {text: "About 5.20 times as large.", feedback: "Intensity range increases by √3. The growth rate increases by the cube of that factor."},
        {text: "Twenty-seven times as large.", feedback: "Cubing the entire depth ratio misses the square root in intensity range."},
      ],
      correct: 1,
    },
  },
  {
    week: "08", example: 2, after: 1,
    start: {
      prompt: "Suppose a third pass used the same coverage. Which issue prevents repeated passes from making the overall miss probability arbitrarily small?",
      options: [
        {text: "All passes share the same inaccessible region.", feedback: "The access state is fixed for a flaw. Conditional independence within the accessible region cannot remove that blind spot."},
        {text: "Accessible flaws have a nonzero single-pass miss probability.", feedback: "Independent misses in the accessible group can become rare with enough repetitions. That group alone creates no positive floor."},
        {text: "The number of detected flaws is unknown.", feedback: "The stated probabilities permit reasoning about a randomly chosen flaw without an observed count."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Before seeing a second pass, how likely is it that a flaw missed once belongs to the inaccessible region?",
      options: [
        {text: "About 10%.", feedback: "That was the prior fraction among all flaws. A miss is more common in the inaccessible group."},
        {text: "About 95%.", feedback: "That is the detection probability for accessible flaws. It does not describe the composition of the missed group."},
        {text: "About 69%.", feedback: "Inaccessible flaws contribute 0.10 of all cases to the misses. Accessible misses add 0.90 times 0.05. Divide by their sum."},
      ],
      correct: 2,
    },
  },
  {
    week: "09", example: 1, after: 2,
    start: {
      prompt: "Assume the supplied wear coefficient stays valid in a volume model proportional to force times sliding distance over hardness. If the same volume is spread across twice the area, which prediction changes?",
      options: [
        {text: "The calculated volume halves.", feedback: "The specified force, distance, coefficient and hardness still set the same volume. Area enters the depth calculation."},
        {text: "The inferred mean depth halves.", feedback: "Holding volume fixed while doubling its support halves the average removed thickness."},
        {text: "The maximum groove depth must halve.", feedback: "An average does not specify how the volume is distributed within the worn region."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Could the calculated 6 mm³ be consistent with a region that is uniformly 40 µm deep and unworn elsewhere on the stated area?",
      options: [
        {text: "Yes, over a quarter of the area.", feedback: "A depth of 0.040 mm over 150 mm² removes 6 mm³. The full-area mean can still be 10 µm."},
        {text: "No, because 40 µm exceeds the mean.", feedback: "The local depth need not equal the average when other regions are unworn."},
        {text: "Yes, if it covers the full area.", feedback: "Applying 0.040 mm across 600 mm² would require four times the predicted volume."},
      ],
      correct: 0,
    },
  },
  {
    week: "10", example: 2, after: 1,
    start: {
      prompt: "Three failures occurred at 100, 250 and 400 h. Two independent scheduled removals occurred at 200 and 500 h. In the exponential likelihood, how should each removal enter?",
      options: [
        {text: "Count it as a failure at the removal time.", feedback: "The record establishes survival to that time. A failure event has not been observed."},
        {text: "Exclude its entire operating history.", feedback: "Time observed without a failure still informs the rate, even when the eventual failure time is unknown."},
        {text: "Count only its hours at risk.", feedback: "The survival factor contributes exposure. Only observed failures supply the additional hazard factors."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Using the fitted constant hazard, which quantity gives the chance of reaching 350 h given survival to 250 h, where S is survival from new?",
      options: [
        {text: "S(350).", feedback: "That includes units that fail before reaching 250 h. The question is conditional on being present at that age."},
        {text: "S(350) / S(250).", feedback: "The two exponential factors cancel the first 250 h. The remaining interval has length 100 h."},
        {text: "S(250) minus S(350).", feedback: "This is the unconditional probability of failure in that interval, rather than survival among those entering it."},
      ],
      correct: 1,
    },
  },
  {
    week: "11", example: 1, after: 2,
    start: {
      prompt: "Let cumulative hazard be minus the natural logarithm of survival. Do the two readings agree with a single constant hazard from age zero?",
      options: [
        {text: "Yes, because both survival values use exponentials.", feedback: "An exponential expression at each point does not by itself make its exponent linear in time."},
        {text: "No, cumulative hazard quadruples as time doubles.", feedback: "A constant hazard would double cumulative hazard over this change of age. The readings show faster growth."},
        {text: "No, because survival should grow with age.", feedback: "Survival cannot increase with age in this model. Its decrease alone does not distinguish hazard shapes."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Using the fitted shape 2 and scale 1000 h, which 100 h interval has lower conditional survival for a unit that reaches its start?",
      options: [
        {text: "From 0 to 100 h.", feedback: "The hazard grows with age here. Early life has the smaller cumulative hazard increment."},
        {text: "Both are equal.", feedback: "An exponential lifetime with constant hazard would have that property. The fitted shape is two."},
        {text: "From 500 to 600 h.", feedback: "The squared normalized age increases by 0.11 there, compared with 0.01 in the first 100 hours."},
      ],
      correct: 2,
    },
  },
  {
    week: "12", example: 2, after: 1,
    start: {
      prompt: "Suppose one channel becomes perfect whenever cooling is available. What system failure mechanism remains in this model?",
      options: [
        {text: "Loss of shared cooling.", feedback: "The perfect channel covers all adequately cooled missions, but it also stops when cooling is lost."},
        {text: "Failure of the original imperfect channel alone.", feedback: "Either channel suffices. The perfect one carries every adequately cooled case."},
        {text: "No failure mechanism remains.", feedback: "The improvement was conditional on adequate cooling. It did not remove the shared dependency."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "A second design keeps each channel’s 0.02 conditional failure probability but halves the cooling-loss probability. Which term in total failure probability changes?",
      options: [
        {text: "Only the shared-loss term.", feedback: "The probability of reaching the adequately cooled branch increases too, changing its unconditional contribution."},
        {text: "Both cooling-state weights.", feedback: "The two cooling states now have weights 0.005 and 0.995. The failure probability within adequate cooling remains 0.0004."},
        {text: "Only the conditional pair probability.", feedback: "The channel behavior given cooling was kept fixed. Changing the chance of cooling loss changes the branch weights."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 1, after: 1,
    start: {
      prompt: "Given that the simulated fault occurs, which two disjoint histories lead to loss through this fault?",
      options: [
        {text: "Detection and unsuccessful response.", feedback: "The second history is a subset of the first. Adding their probabilities would double count it."},
        {text: "A missed detection and a successful intervention.", feedback: "A successful intervention averts loss. It cannot contribute to the loss total."},
        {text: "A miss, or a failed action after a trigger.", feedback: "One branch never triggers the intervention. The other reaches it and fails. Only one can happen on a given fault."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A proposed change makes the response certain to succeed whenever triggered, with all else unchanged. What mission loss probability from this fault remains?",
      options: [
        {text: "0.05%.", feedback: "Only missed detections remain. The first step found 0.0005 per mission, equivalent to 0.05%."},
        {text: "5%.", feedback: "This is the missed fraction given a fault. The mission probability must also include fault occurrence."},
        {text: "Zero.", feedback: "The response still depends on a trigger. A perfect action cannot help when the fault is missed."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 2, after: 2,
    start: {
      prompt: "Would a negative result logically eliminate the larger predicted flaw under the stated inspection model?",
      options: [
        {text: "Yes, because detection at 3 mm is above one half.", feedback: "A high detection probability still permits misses. A threshold at one half would be an added decision rule."},
        {text: "No, that history still allows a miss.", feedback: "The probability of a negative observation is positive even if the larger flaw is present."},
        {text: "Yes, because the two histories are exhaustive.", feedback: "Exhaustive alternatives limit what can be true. They do not make a fallible measurement conclusive."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If prior odds favored the larger history by exactly seven to one instead of equally, how would the same negative inspection update them?",
      options: [
        {text: "The smaller history would lead seven to one.", feedback: "That result used equal prior weights. The revised prior already favors the larger history."},
        {text: "The larger history would lead forty-nine to one.", feedback: "The likelihood ratio for the negative result favors the smaller history, so it opposes the new prior."},
        {text: "The two histories would tie.", feedback: "The sevenfold likelihood advantage for the smaller history would exactly cancel the larger history’s sevenfold prior advantage."},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
