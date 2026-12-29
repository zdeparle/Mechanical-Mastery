import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 2, after: 1,
    start: {
      prompt: "If encoder resolution doubled and both counts-per-turn settings were updated correctly, what would happen to the travel error at six whole turns with the same pulley mismatch?",
      options: [
        {text: "It would halve.", feedback: "Individual count steps shrink, but twice as many counts cover each turn. The wrong distance per turn remains."},
        {text: "No change.", feedback: "For whole turns, actual and assumed travel depend here on pulley advance. Finer counting cannot remove a scale bias."},
        {text: "It would double.", feedback: "The extra counts would also be divided by twice the counts per turn."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "An independent gauge can compare reported minus actual displacement after a forward stroke and again after an equal reverse stroke back to the start. Under this scale error alone, which record should it see?",
      options: [
        {text: "Positive error at full travel and zero on return.", feedback: "The controller underreports the forward displacement because each turn moves farther than expected."},
        {text: "Negative error at full travel and twice that error on return.", feedback: "The reverse count increment has the opposite sign. It undoes the forward displacement error at the start."},
        {text: "Negative error at full travel and zero on return.", feedback: "A reversible scale error can disappear in a round trip. Keep the intermediate gauge comparison."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "Which change would undermine the claim that the same zero shift enters both pad readings?",
      options: [
        {text: "Rezeroing between readings.", feedback: "The two readings could then carry different shifts. A new bound on their difference would be needed."},
        {text: "Reporting both heights in millimetres.", feedback: "A consistent unit change scales both offsets equally. It preserves the cancellation."},
        {text: "Swapping the order of subtraction.", feedback: "This reverses the difference sign. Identical offsets still cancel."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose the recorded difference is pad A minus pad B, and each residual is recorded minus true after removing the shared zero. Which residual pair makes the true difference largest?",
      options: [
        {text: "A +1 µm and B −1 µm.", feedback: "That makes the recorded difference too high, so correcting it reduces the true gap."},
        {text: "A −1 µm and B +1 µm.", feedback: "The recorded gap is then 2 µm too small. Undoing these opposing errors gives the largest possible gap."},
        {text: "Both +1 µm.", feedback: "These equal residuals cancel as well, leaving the reported gap unchanged."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 3, after: 1,
    start: {
      prompt: "Treat the two marker pairs as exact. What additional timing assumption makes them sufficient to predict B at an interior A time?",
      options: [
        {text: "The two clocks show the same origin.", feedback: "Their first markers differ by 0.200 s, so their zero readings are already inconsistent."},
        {text: "The B minus A offset is constant.", feedback: "It grows by 0.002 s across the interval. A constant offset cannot reproduce both pairs."},
        {text: "A constant relative clock rate.", feedback: "A straight time mapping then has only two unknowns, determined by two matched events."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Using the shown rate and offset, an analyst corrects only the offset. At A = 5 s, how far off is that mapped B time?",
      options: [
        {text: "1 ms too early.", feedback: "Halfway between the two markers, half the 2 ms growth in offset has accumulated. The analyst leaves it out."},
        {text: "1 ms too late.", feedback: "B advances slightly faster. Ignoring the rate effect makes the mapped number smaller."},
        {text: "2 ms too early.", feedback: "That is the accumulated rate discrepancy at the second marker, twice the elapsed time in this question."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 2, after: 1,
    start: {
      prompt: "Suppose the tolerance is ±80 µm at every evaluation point. Why reserve the three interior positions when selecting an endpoint correction?",
      options: [
        {text: "Their errors can be averaged into the endpoint fit.", feedback: "That would use the same points for calibration and evaluation. A low mean could still hide a local miss."},
        {text: "They can expose a departure between fitted endpoints.", feedback: "Passing at two fitted locations imposes no guarantee on a nonlinear residual inside the interval."},
        {text: "Their mean can replace the worst location.", feedback: "The condition applies point by point. A favorable average cannot cancel a failed position."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A revised correction is tuned to all five current positions and now gives exact agreement there. What evidence best tests transfer between those points?",
      options: [
        {text: "The zero residual on the original midpoint.", feedback: "The midpoint now helped choose the correction. Its exact fit no longer challenges the fitted shape."},
        {text: "The old residuals under the previous correction.", feedback: "These document the earlier defect, not the performance of the revised mapping."},
        {text: "New locations under the frozen revision.", feedback: "Previously unused locations can test whether the correction transfers beyond its fitted inputs. Keep their bounds with the readings."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 3, after: 1,
    start: {
      prompt: "Keep the oscillation and sampling rates equal. What could shifting the first sample from a zero crossing to a positive crest do to a stable sinusoid?",
      options: [
        {text: "Produce alternating positive and negative crests.", feedback: "That would require a half-cycle phase change between samples. Here the phase repeats once per cycle."},
        {text: "Reduce the recorded peak to one half.", feedback: "At a positive crest the full amplitude is recorded. No averaging over a period has been specified."},
        {text: "Produce a constant positive sequence.", feedback: "Every reading falls at the same positive phase, which can masquerade as a steady offset."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "With exact timing, suppose the sample rate is doubled to 50 Hz and the first sample is still at the zero crossing. Would that necessarily expose the 25 Hz sine?",
      options: [
        {text: "Yes, the two samples per period include a peak.", feedback: "The samples are separated by half a period. From one zero crossing that lands on the next zero crossing."},
        {text: "No, every sample can still be zero.", feedback: "The phase step is π radians, so this sine starts and stays at zeros on the new sampling grid."},
        {text: "Yes, because the samples alternate in sign.", feedback: "A different starting phase could produce alternating signed readings. This start gives zero at both phases."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 2, after: 1,
    start: {
      prompt: "A delayed message has a valid file checksum. What can that checksum establish on its own, assuming a trusted reference checksum?",
      options: [
        {text: "The received bytes match the expected checksum.", feedback: "Integrity evidence helps detect changed bytes. The message still needs an unambiguous link to the active attempt."},
        {text: "The sheet was successfully verified on the current attempt.", feedback: "A matching file checksum can accompany a valid but stale message from an earlier attempt."},
        {text: "The verification fault has cleared.", feedback: "Consistency of the bytes does not establish a change in the equipment or workflow state."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "If the exact same late message arrives again, how should an audit that separates deliveries from accepted work account for it?",
      options: [
        {text: "Count another accepted sheet.", feedback: "Multiple transmissions can describe the same work. The extra message adds no new sheet or result."},
        {text: "Clear the earlier fault after two matching messages.", feedback: "Duplicating one result provides no independent evidence about the original fault."},
        {text: "Record a duplicate, no new acceptance.", feedback: "The delivery history may matter when diagnosing the delay. Its repeated attempt identifier prevents counting another job."},
      ],
      correct: 2,
    },
  },
  {
    week: "07", example: 2, after: 1,
    start: {
      prompt: "Suppose the peak limit is 2 K everywhere. Can a center-only instrument ever demonstrate a violation if it cannot establish full coverage?",
      options: [
        {text: "No, it needs every edge to be observed.", feedback: "To refute a universal ceiling, one covered location with a resolved exceedance is enough."},
        {text: "Yes, any center value below 2 K shows an edge must be hotter.", feedback: "A lower center reading places no lower bound above the limit on an unobserved edge."},
        {text: "Yes, if a covered point definitely exceeds 2 K.", feedback: "A verified violation at any one location disproves the field-wide requirement even with gaps elsewhere."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Suppose the measured center peak is 1.60 K with a 0.10 K hard bound. A validated model bounds the hottest location anywhere over the trial to at most 0.25 K above the true center peak. What ceiling follows?",
      options: [
        {text: "1.85 K.", feedback: "This uses the nominal center value without adding its possible upward error."},
        {text: "1.95 K.", feedback: "First bound the true center peak by 1.70 K. Apply the additional spatial allowance to that upper value."},
        {text: "2.05 K.", feedback: "The 0.10 K bound applies to the peak itself. Applying another copy to the modeled difference has no basis in these givens."},
      ],
      correct: 1,
    },
  },
  {
    week: "08", example: 2, after: 1,
    start: {
      prompt: "A reference slip adds the same unknown displacement to every reading in one run. Which transformation isolates a left-to-right change without fitting the slip?",
      options: [
        {text: "Average the two residuals in that run.", feedback: "A shared additive error passes unchanged through an average."},
        {text: "Subtract the left reading from the right in that run.", feedback: "The same slip enters with opposite signs. A spatial contrast survives."},
        {text: "Compare the right edge with the left edge of another run.", feedback: "That mixes the two reference conditions. The errors need not cancel across runs."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If a straight residual profile is assumed between the edges, what midpoint would the second run predict and how could that assumption be challenged?",
      options: [
        {text: "+12 µm, tested at the midpoint.", feedback: "At halfway the two edge readings have equal weight. An interior target tests the interpolation independently."},
        {text: "+30 µm, checked by repeating the right edge.", feedback: "Half the edge difference is an offset from the left edge, not the midpoint residual itself."},
        {text: "+60 µm, checked by reusing both edges.", feedback: "The contrast is the full change between edges. Its agreement across runs cannot verify an interior shape."},
      ],
      correct: 0,
    },
  },
  {
    week: "09", example: 1, after: 1,
    start: {
      prompt: "If speed varied nonlinearly between those endpoint values during the exposure, with no reversal, what additional information would determine the travel exactly?",
      options: [
        {text: "The mean speed over that exposure alone.", feedback: "For forward motion, the time integral of speed equals mean speed over that interval times duration."},
        {text: "The mean speed over the whole pass.", feedback: "Other intervals can change the pass average while preserving the local motion, or compensate for a different exposure history."},
        {text: "The maximum speed in the exposure.", feedback: "The maximum supplies an upper bound on travel. It does not determine the time spent at other speeds."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "If the same 48 to 56 mm/s linear ramp is compressed into 0.45 ms and the exposure covers that ramp, how far does the image move relative to a 25 µm ceiling?",
      options: [
        {text: "25.2 µm, over the ceiling.", feedback: "This uses the peak speed for the entire interval. The specified ramp has a smaller mean."},
        {text: "22.5 µm, below the ceiling.", feedback: "That uses the full-pass mean. It does not describe the compressed ramp."},
        {text: "23.4 µm, below the ceiling.", feedback: "The endpoint average stays at 52 mm/s. Multiplying by 0.45 ms gives 23.4 µm."},
      ],
      correct: 2,
    },
  },
  {
    week: "10", example: 2, after: 1,
    start: {
      prompt: "Take the interaction as a difference of two differences across four cells. If all four readings can shift independently within hard bounds, which shifts make the interaction smallest?",
      options: [
        {text: "All four errors at their negative limit.", feedback: "Two plus signs and two minus signs cancel the same error on every cell."},
        {text: "Opposite errors on the two rows, constant within each row.", feedback: "Taking the difference within each row cancels a rowwise shift before forming the interaction."},
        {text: "Lower the plus terms, raise the minus terms.", feedback: "Taking each cell toward the adverse edge makes all four changes reduce the contrast together."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "The comparison bound on just one cell is tightened from ±4 µm to ±1 µm. All central readings stay fixed. Is strict positivity now established?",
      options: [
        {text: "Yes, because the uncertainty shrinks below 16 µm.", feedback: "The relevant comparison is with the 13 µm central interaction, not the former uncertainty."},
        {text: "No, a zero interaction remains possible.", feedback: "The new bound is 4 + 4 + 4 + 1 = 13 µm. The lower endpoint is exactly zero."},
        {text: "No, a negative interaction is still possible.", feedback: "The interval now touches zero but goes no lower under these revised hard bounds."},
      ],
      correct: 1,
    },
  },
  {
    week: "11", example: 2, after: 1,
    start: {
      prompt: "A straight-line displacement model is fitted at two distinct heights. Why is a third reading at another height useful?",
      options: [
        {text: "It eliminates uncertainty in the two endpoint readings.", feedback: "The original measurement bounds remain. A third reading supplies a comparison with their prediction."},
        {text: "It tests a prediction left free of the third reading.", feedback: "A line can match both endpoint values exactly. The independent interior observation can challenge that shape."},
        {text: "It determines a unique physical cause for any mismatch.", feedback: "An interior disagreement might be flexure, a changed reference or another modeling error. The observation alone cannot distinguish them."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Using the shown prediction interval, what is the smallest gap between any allowed midpoint observation and any permitted prediction?",
      options: [
        {text: "3 µm.", feedback: "The observed interval begins at 24 µm. The highest prediction is 21 µm. Even those closest endpoints remain apart."},
        {text: "7 µm.", feedback: "That is the separation of the central values. Both comparisons can move within their stated bounds."},
        {text: "11 µm.", feedback: "This pairs the highest observation with the lowest prediction, giving the largest possible gap."},
      ],
      correct: 0,
    },
  },
  {
    week: "12", example: 3, after: 1,
    start: {
      prompt: "Suppose a positive saving means original time minus proposed time. If one reviewer’s saving is negative, what belongs in a mean over all three reviewers with equal weights?",
      options: [
        {text: "Keep it with its sign.", feedback: "The reviewer took longer under the change. That lost time offsets the gains for the others."},
        {text: "Replace it by zero.", feedback: "Clipping would hide time added by the proposed interface and bias the mean upward."},
        {text: "Use its absolute value.", feedback: "That measures the magnitude of a change while losing whether the task was faster or slower."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose the third reviewer’s role handles twice as many tasks as each other role, with the shown savings representative within each role. What saving per task follows?",
      options: [
        {text: "5 s.", feedback: "This weights the reviewers equally, which is different from the specified task mix."},
        {text: "3.75 s.", feedback: "Dividing the original total by four adds a task in the denominator without adding its time change."},
        {text: "2 s.", feedback: "For a four-task group the savings are 12, 10, −7 and −7 s. Together they save 8 s, or 2 s per task."},
      ],
      correct: 2,
    },
  },
  {
    week: "13", example: 2, after: 1,
    start: {
      prompt: "When either interruption by itself makes the service unavailable, what must be known in addition to each duration to recover total downtime?",
      options: [
        {text: "The number of fault reports issued.", feedback: "Multiple reports can describe one interval. Their count gives no information about time shared by the two types."},
        {text: "Which interruption was more severe.", feedback: "Severity may matter to consequences, but either interruption already prevents service."},
        {text: "How long the two intervals overlap.", feedback: "Every minute with at least one active interruption counts once. The shared duration has been counted twice in the sum."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "If the second interruption shifts to minutes 55–75 with its duration unchanged, what happens to service availability over the same 300 minutes?",
      options: [
        {text: "It stays at the original value.", feedback: "A five-minute overlap has disappeared. Those minutes can no longer be subtracted from the summed durations."},
        {text: "It falls to 85%.", feedback: "The intervals now meet without sharing positive duration. Total downtime is 45 min and uptime is 255 min."},
        {text: "It rises to about 88.33%.", feedback: "Separating two outages increases the total covered time. Availability must fall, not rise."},
      ],
      correct: 1,
    },
  },
  {
    week: "14", example: 3, after: 1,
    start: {
      prompt: "Suppose both reports cover the same chart and the same camera serial number. Which uncertainty still prevents treating the tests as one release demonstration?",
      options: [
        {text: "Whether the reports were signed on the same day.", feedback: "Matching test dates alone cannot establish how the camera operated in either run."},
        {text: "Whether one setting meets both requirements.", feedback: "The serial number identifies the camera. Settings can alter image quality and thermal response on the same hardware."},
        {text: "Whether the same reviewer opened both reports.", feedback: "A common reviewer may notice a mismatch but does not supply the missing evidence."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Assume the dimmer setting stays frozen and its thermal evidence is complete. Which new result would directly close the stated readability gap?",
      options: [
        {text: "A reader pass under the required dimmer conditions.", feedback: "That evaluates the missing outcome under the same conditions as the retained thermal record."},
        {text: "Another perfect chart at the brighter setting with the same reader.", feedback: "This checks repeatability of the brighter setting without testing the release configuration."},
        {text: "A second thermal pass at the dimmer setting with closer temperature spacing.", feedback: "Better thermal coverage cannot establish that the dimmer image can be read."},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
