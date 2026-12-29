import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 3, after: 1,
    start: {
      prompt: "Keep both activities independent and start them together. Which one-second improvement would shorten the wait before the next step?",
      options: [
        {text: "Cut file conversion by one second.", feedback: "Even after this cut, conversion lasts longer than the return. Its finish controls the wait."},
        {text: "Cut carriage return by one second.", feedback: "The file still needs the original conversion time. The carriage would wait longer at home."},
        {text: "Either cut saves one second.", feedback: "That reasoning fits a strictly sequential pair. Here the finishing times compete."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "With the 14 s joint interval, how late could return start without delaying the next step?",
      options: [
        {text: "No delay is possible.", feedback: "The carriage finishes earlier than the file when both start together."},
        {text: "Up to 12 s.", feedback: "That is the travel duration. Starting then would postpone the finish to 24 s."},
        {text: "Up to 2 s.", feedback: "A two-second offset puts both finishes at 14 s. Any later start extends the joint clock."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "Use reported position minus target as signed error. R2 limits its magnitude to 80 µm. Which direction of measurement correction makes this case least favorable?",
      options: [
        {text: "Move the reported value higher.", feedback: "The reading is already below the target. A small increase closes the gap."},
        {text: "Move the reported value lower.", feedback: "Moving farther below the target increases the magnitude of the negative discrepancy."},
        {text: "Split the bound equally between directions.", feedback: "The 8 µm bound is a possible excursion on either side. Halving it would shrink the stated uncertainty."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Keeping the −74 µm central error and an inclusive ±80 µm limit, what largest symmetric measurement bound would still let the entire interval pass at this point?",
      options: [
        {text: "6 µm.", feedback: "The adverse edge then touches −80 µm, which remains inside the inclusive limit."},
        {text: "2 µm.", feedback: "This would work, but it leaves 4 µm of unused clearance on the adverse side."},
        {text: "8 µm.", feedback: "The lower endpoint would reach −82 µm, so the interval would still straddle the limit."},
      ],
      correct: 0,
    },
  },
  {
    week: "03", example: 2, after: 1,
    start: {
      prompt: "Assume the times are per accepted job of each type and transfer to the new queue. Which count supplies the weights for expected time per accepted job?",
      options: [
        {text: "The number of scan attempts in each class.", feedback: "Faint sheets might need more attempts. Those attempts already contribute time to the accepted-job figures."},
        {text: "The number of seconds spent on each class.", feedback: "That would give longer jobs extra weight simply because they require more time."},
        {text: "The number of accepted jobs in each class.", feedback: "Each term is time per acceptance. Multiplication by acceptances recovers total time for that class."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "With those same class times, what is the effect of shifting ten percentage points of accepted jobs from clean to faint?",
      options: [
        {text: "Add 13.5 s to the mean.", feedback: "That adds the faint jobs without removing the clean jobs they replace."},
        {text: "Add 6 s to the mean.", feedback: "Each shifted job costs 60 s more. One tenth of that difference reaches the overall average."},
        {text: "Add 10.5 s to the mean.", feedback: "The balanced trial mean is an absolute time. Only the difference between classes governs the shift."},
      ],
      correct: 1,
    },
  },
  {
    week: "04", example: 2, after: 1,
    start: {
      prompt: "If service resumed at exactly 4 MB/s and the sensor continued unchanged, what would the queue do between stalls?",
      options: [
        {text: "Return to zero after another 0.12 s.", feedback: "This assumes no more incoming data. New bytes keep arriving at the service rate."},
        {text: "Hold the accumulated backlog.", feedback: "Each byte removed is replaced by a byte arriving. No service capacity remains to clear old data."},
        {text: "Grow at 4 MB/s.", feedback: "That describes a complete receiver stall. Here the receiver has resumed."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "At the actual 6 MB/s service rate, a second 0.12 s stall starts 0.10 s after restart. How large is the backlog at its end if the queue can hold it all?",
      options: [
        {text: "0.48 MB.", feedback: "This assumes an empty queue at the second stall. The brief restart clears only 0.20 MB."},
        {text: "0.96 MB.", feedback: "This includes both arrivals during stalls but omits the net clearing between them."},
        {text: "0.76 MB.", feedback: "Of the original 0.48 MB, 0.28 MB remains. The second pause adds another 0.48 MB."},
      ],
      correct: 2,
    },
  },
  {
    week: "05", example: 3, after: 1,
    start: {
      prompt: "A colleague centers the travel and quotes only 305 mm of stroke on each side. Which physical length must still fit in one fixed bay?",
      options: [
        {text: "Bed length plus total travel.", feedback: "Both extremes occur in the same bay. Moving the origin cannot shorten the swept span."},
        {text: "The bed plus one 305 mm half-stroke.", feedback: "That misses the opposite excursion measured from the centered bed."},
        {text: "Twice the length of the bed.", feedback: "This would count any region occupied in both extreme positions twice."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keeping the length and travel shown, suppose 15 mm of clearance is required at each end. How much extra bay length beyond 1200 mm would be necessary?",
      options: [
        {text: "65 mm.", feedback: "That provides the 50 mm shortfall and only one clearance allowance."},
        {text: "80 mm.", feedback: "The required bay is 1250 mm plus two clearances, or 1280 mm total."},
        {text: "30 mm.", feedback: "Those clearances alone cannot resolve the deficit already present with zero clearance."},
      ],
      correct: 1,
    },
  },
  {
    week: "06", example: 3, after: 1,
    start: {
      prompt: "For the smallest possible B minus A score, how should the two independent service errors line up?",
      options: [
        {text: "Raise both service ratings.", feedback: "On an unclipped scale, equal increases cancel when the scores are subtracted."},
        {text: "Lower A and raise B.", feedback: "That expands B’s advantage at a positive service weight."},
        {text: "Raise A and lower B.", feedback: "The higher A and the lower B move the difference in the same adverse direction."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Keep the nominal five-point lead and weight of 0.70. If a paired study bounded the error in the service difference itself to four points, how small could B’s lead become?",
      options: [
        {text: "2.2 points.", feedback: "The paired bound acts once on the difference. Its weighted effect is at most 2.8 points."},
        {text: "1 point.", feedback: "This subtracts four raw service points directly from a weighted total."},
        {text: "−0.6 points.", feedback: "This keeps the original eight-point bound even though the new bound already applies to the difference."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 2, after: 1,
    start: {
      prompt: "For a 600 mm capture with forward speed always at least 47 mm/s, how should the maximum sequential file time enter an 18 s upper-bound test?",
      options: [
        {text: "Use the larger of capture and file time.", feedback: "That would be appropriate if the entire file task could overlap capture. These stages are sequential."},
        {text: "Add it to the slowest capture plus ramps.", feedback: "The slowest permissible pass can coincide with the longest file completion. Both durations must be covered."},
        {text: "Use an average file time at the speed floor.", feedback: "An average removes the stated joint extreme and cannot establish a guaranteed deadline."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If file completion is capped at 4.8 s instead, with the same 600 mm path and 18 s deadline, what does the model support?",
      options: [
        {text: "A guaranteed miss by roughly 0.066 s.", feedback: "This uses the earlier 4.9 s ceiling. Removing a tenth of a second changes the decision."},
        {text: "A pass with 0.10 s to spare.", feedback: "The 0.10 s is the improvement. Some of it is needed to offset the earlier potential overrun."},
        {text: "A pass with about 0.034 s to spare.", feedback: "The upper duration is about 17.966 s. Any omitted overhead would need a separate allowance."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 1, after: 1,
    start: {
      prompt: "Let k be image X shift per unit height change. If the same sag occurred with k exactly zero and all other X terms zero, which conclusion follows?",
      options: [
        {text: "No X shift, focus still uncertain.", feedback: "Zero first-order coupling removes this path into X. A change in height may still matter to the optics."},
        {text: "No change in any image property.", feedback: "Only one coordinate’s sensitivity has been specified. Focus has its own response."},
        {text: "An X error equal to the sag magnitude.", feedback: "That substitutes unit coupling for the stipulated zero sensitivity."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keep the +6 µm contribution. A separate X term is only bounded between −5 and +5 µm. If either endpoint can occur, what is the largest possible magnitude of the sum?",
      options: [
        {text: "1 µm.", feedback: "That extreme opposes the known shift and gives the smallest possible magnitude."},
        {text: "11 µm.", feedback: "A +5 µm term can reinforce the known shift. The adverse endpoint therefore reaches +11 µm."},
        {text: "About 7.8 µm.", feedback: "A root-sum-square estimate cannot bound every allowed combination of signed errors."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 3, after: 1,
    start: {
      prompt: "Keep the 10 µm grid spacing, but shift its origin by +5 µm. What happens to the requested 35 µm event?",
      options: [
        {text: "It stays midway between two possible edges.", feedback: "A half-pitch origin shift moves every edge onto a former midpoint."},
        {text: "The edge spacing falls to 5 µm.", feedback: "An origin change translates the whole grid together. It creates no extra edges."},
        {text: "It now falls exactly on an edge.", feedback: "Starting at 5 µm, three whole 10 µm increments reach the target."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Back on the original grid, suppose two successive targets are 35 and 135 µm. Pick the upper edge first, then the lower. What spacing results?",
      options: [
        {text: "90 µm.", feedback: "The two triggers occur at 40 and 130 µm. Their opposite offsets shorten the requested interval."},
        {text: "100 µm.", feedback: "This would require both events to use the same signed placement offset."},
        {text: "110 µm.", feedback: "That larger spacing comes from choosing the lower edge and then the upper edge."},
      ],
      correct: 0,
    },
  },
  {
    week: "10", example: 3, after: 1,
    start: {
      prompt: "Start the first pass with no temperature excess. If an extra wait reduces the retained fraction from 45% to 30%, which peak first changes?",
      options: [
        {text: "The second.", feedback: "The first rise has no earlier heat to inherit. The next pass carries a smaller residue from that first rise."},
        {text: "The first.", feedback: "The initial thermal condition is unchanged, and a single pass still adds the same heat."},
        {text: "The third.", feedback: "Only one waiting interval is needed for the changed retention to affect a later peak."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Each pass still adds 1.3 K from an initially cool start. With 30% retention, what does the model predict relative to an inclusive 2 K peak limit for repeated passes?",
      options: [
        {text: "Eventually above 2 K.", feedback: "Successive increments shrink geometrically. A positive addition each pass need not lead to an unlimited peak."},
        {text: "Exactly 2 K in the limit.", feedback: "A 2 K peak would leave 0.6 K, giving 1.9 K after one more pass. It cannot be the fixed point."},
        {text: "Always below 2 K.", feedback: "Even starting at 2 K, the next peak would be 1.9 K. From below that limit the increasing update stays below it."},
      ],
      correct: 2,
    },
  },
  {
    week: "11", example: 2, after: 1,
    start: {
      prompt: "The example starts at 50 mm/s with a modeled braking deceleration of 250 mm/s² after the delay. Where does continued acceleration during that delay enter the travel estimate?",
      options: [
        {text: "Only in the delay travel.", feedback: "Acceleration also changes the speed from which braking begins."},
        {text: "In both travel phases.", feedback: "The forward displacement accumulates at rising speed. The brake must then remove that higher speed."},
        {text: "Only in braking distance.", feedback: "The carriage is already moving faster than 50 mm/s before the delay ends."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Using the shown delayed speed, how does the subsequent braking distance compare with braking from 50 mm/s at the same constant deceleration?",
      options: [
        {text: "It increases about 16%.", feedback: "That describes the speed ratio. The time spent braking also increases."},
        {text: "It increases about 8%.", feedback: "Halving a fractional speed change misses the effect of both higher mean speed and longer braking time."},
        {text: "It increases about 35%.", feedback: "The triangular speed history has both a higher starting speed and a longer duration. Its area scales with speed squared."},
      ],
      correct: 2,
    },
  },
  {
    week: "12", example: 3, after: 1,
    start: {
      prompt: "Suppose a reviewer adds the 3 µm bound once for each of the two heights. What information would justify that change?",
      options: [
        {text: "Independent ±3 µm bounds per pad.", feedback: "Independent adverse height errors can reinforce in a difference. The given report instead assigns one bound to the result."},
        {text: "The difference happens to be positive.", feedback: "The sign changes which endpoint is adverse. It says nothing about how the bound was constructed."},
        {text: "Both heights use the same datum.", feedback: "A shared datum error can even cancel in a difference. It does not by itself justify two independent allowances."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keeping the same +10 µm central reading, what would an improved 2 µm bound establish against the inclusive limit?",
      options: [
        {text: "It establishes a violation at +12 µm.", feedback: "The specification permits equality. A possible endpoint on the boundary is still allowed."},
        {text: "It supports acceptance for this difference.", feedback: "The interval from +8 to +12 µm lies entirely inside the allowed range, including its upper edge."},
        {text: "It remains unresolved until the bound is zero.", feedback: "Uncertainty can remain when every admissible value already meets the specification."},
      ],
      correct: 1,
    },
  },
  {
    week: "13", example: 1, after: 1,
    start: {
      prompt: "Suppose every pass acquires all nine fiducials without moving the tray between marks. Which action actually repeats the full combination once?",
      options: [
        {text: "Read a second fiducial from the first pass.", feedback: "That adds information at a new position while sharing the same acquisition."},
        {text: "Process the same file twice.", feedback: "That can explore software behavior but cannot repeat the motion and placement conditions."},
        {text: "Repeat the pass at fixed settings.", feedback: "A full repeat collects a new set of nine coordinates under the same nominal combination."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "All 36 passes are completed. A log shows one fresh tray seating per group of three repeats and none between those repeats. How many fresh seatings are represented?",
      options: [
        {text: "12.", feedback: "There is one seating for each combination of ambient block, motion setting and chart placement."},
        {text: "36.", feedback: "Three passes share each seating. A pass count alone overstates the number of reseatings."},
        {text: "324.", feedback: "Coordinates in one pass share its seating and alignment."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 1, after: 1,
    start: {
      prompt: "For uniform forward travel, the exposure duration rises while speed stays fixed. Which evidence could still support the 25 µm limit for the new setting?",
      options: [
        {text: "A timing pass for the earlier setting.", feedback: "Finishing a pass on schedule at the earlier exposure cannot constrain motion during the revised exposure."},
        {text: "A bound on travel during the revised exposure.", feedback: "A bound on actual speed over that interval and the revised exposure duration can establish a travel ceiling."},
        {text: "A sharper file from an earlier reader study.", feedback: "An image judgment under different settings cannot establish the new displacement limit."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "At 48 mm/s and 0.52 ms the nominal travel is 24.96 µm. If speed may be 0.2 mm/s higher with duration fixed, is that enough evidence for the limit?",
      options: [
        {text: "No, worst-case travel is 25.064 µm.", feedback: "The increase adds 0.104 µm, more than the 0.04 µm nominal margin."},
        {text: "Yes, worst-case travel rounds to 25 µm.", feedback: "Rounding hides a possible exceedance. Compare the unrounded product with the ceiling."},
        {text: "No, every exposure now fails.", feedback: "The range contains acceptable speeds as well. A possible exceedance defeats a guarantee without proving every pass fails."},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
