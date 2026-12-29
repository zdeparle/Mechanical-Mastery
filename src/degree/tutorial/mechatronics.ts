import type {Tutorial} from './schema'

export default [
  {
    week: "01", example: 2, after: 1,
    start: {
      prompt: "A bus transfer always takes 0.12 ms. What else must be known before using that number as the age of a position sample at a controller decision?",
      options: [
        {text: "The times of acquisition and use", feedback: "Both queueing before transfer and waiting after receipt can age a sample without changing the bus time."},
        {text: "Only the bus bandwidth in bits per second", feedback: "The measured transfer time already reflects transmission. Bandwidth does not bound the other delays."},
        {text: "Only the number of encoder counts in one turn", feedback: "That relates counts to motion. It cannot locate the acquisition or use in time."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "The position allowance for age is known. Suppose a sample is 0.18 ms old when a hold begins and the same value is used for a further 0.16 ms. At the stated speed bound, which timing check governs the whole hold?",
      options: [
        {text: "Use 0.18 ms since the controller updates once.", feedback: "That covers position at the start only. The physical stage can continue moving while the value is held."},
        {text: "Use the average age of 0.26 ms.", feedback: "This could describe a time average. The requirement applies throughout motion, including the oldest instant."},
        {text: "Use 0.34 ms at the end of the hold.", feedback: "The stale-position term can approach 34 μm by then. This exceeds the available 30 μm by 4 μm."},
      ],
      correct: 2,
    },
  },
  {
    week: "02", example: 2, after: 1,
    start: {
      prompt: "In this recorded sequence the first sample is labeled time zero. What time belongs to sample number four when counting that first sample as number one?",
      options: [
        {text: "4 ms", feedback: "This would place the first sample at 1 ms. The record begins one interval earlier."},
        {text: "2 ms", feedback: "Only two gaps separate the first three samples. Reaching the fourth adds another gap."},
        {text: "3 ms", feedback: "Four points on a 1 ms grid occupy three intervals from the first to the fourth."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Imagine the 4 ms sample is missing and the revised qualification rule resets the consecutive count on any gap. With the rest of the record unchanged, what can the final two samples establish?",
      options: [
        {text: "The earlier 3 ms high can be carried across the gap.", feedback: "The revised rule expressly resets on missing evidence. The earlier high cannot be joined to later ones."},
        {text: "Only two consecutive valid highs remain after the gap.", feedback: "The 5 and 6 ms samples begin a new run. A third fresh high would be needed to qualify."},
        {text: "The missing sample can be reconstructed from the highs on either side.", feedback: "The input could have changed and returned between the valid readings. A reconstruction would not be a fresh observation."},
      ],
      correct: 1,
    },
  },
  {
    week: "03", example: 2, after: 1,
    start: {
      prompt: "For this decoder, forward edges follow 00 → 01 → 11 → 10 → 00. Starting at state 11, what would a valid one-count reversal toward 01 tell you?",
      options: [
        {text: "It must be positive because the digit pair changes.", feedback: "A changed state is an edge, but direction depends on its order in the declared sequence."},
        {text: "It contributes a negative count.", feedback: "The forward neighbor of 11 is 10. State 01 is the preceding neighbor."},
        {text: "It must invalidate the trace because the count reversed.", feedback: "Changing direction is legitimate. A one-bit edge to the preceding neighbor carries a definite signed count."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "Suppose a second synchronized log supplies one missing intermediate state, 10, between the last 00 and 11. All edges are now accounted for. What signed change belongs to that repaired segment alone?",
      options: [
        {text: "−2 counts", feedback: "From 00 to 10, then 10 to 11, both transitions step backward around the stated cycle."},
        {text: "+2 counts", feedback: "A forward pair would pass through 01 instead of the recovered 10."},
        {text: "Zero counts", feedback: "Two different bits changed in succession. Their transitions both have the same direction here."},
      ],
      correct: 0,
    },
  },
  {
    week: "04", example: 1, after: 1,
    start: {
      prompt: "The shunt signal is bipolar. Why place the zero-current indication near the middle of the permitted amplifier range?",
      options: [
        {text: "To reduce the shunt’s resistive heating", feedback: "At a specified RMS current the shunt loss depends on its resistance. The output offset does not change that loss in this model."},
        {text: "To force every amplifier reading to represent a positive current", feedback: "Current sign follows the displacement from the zero-current indication. A positive voltage can still represent negative current."},
        {text: "To give both current directions equal voltage headroom", feedback: "For symmetric current limits, centering maximizes the smaller of the two available excursions."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Now let the offset rise to 1.75 V while all other limits stay fixed. Which endpoint first constrains a positive gain as it is increased from zero?",
      options: [
        {text: "The +4 A endpoint", feedback: "Only 1.30 V of room remains above the new offset, compared with 1.50 V below it."},
        {text: "The −4 A endpoint", feedback: "The higher offset increases room toward the lower bound, so the negative endpoint has more headroom."},
        {text: "Both still bind together", feedback: "The current range is symmetric about zero. The permitted voltage interval is no longer symmetric about the shifted offset."},
      ],
      correct: 0,
    },
  },
  {
    week: "05", example: 1, after: 1,
    start: {
      prompt: "A technician budgets 96 payload bits per message. In 8N1 operation where must framing time be included?",
      options: [
        {text: "Once per 12-byte packet", feedback: "The receiver finds the start and stop of each asynchronous byte. A packet boundary does not replace byte framing."},
        {text: "At the beginning and end of every byte", feedback: "Each group of eight payload bits has its own start and stop bit. Both consume symbol time even with no idle gaps."},
        {text: "Only when noise forces retransmission", feedback: "Framing is present on a successful first transmission as well. Errors would add a separate cost."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "At t = 0 the first of 250 packets arrives on an idle line. Others follow at 1 ms intervals. With enough queue space, no framing gaps and no other traffic, how many remain unfinished at t = 0.25 s?",
      options: [
        {text: "None, since the queue absorbs the excess", feedback: "A queue can retain pending packets but cannot increase the number of bits transmitted in a quarter-second."},
        {text: "Forty messages", feedback: "That is the backlog growth over a full second. The interval here is a quarter as long."},
        {text: "Ten messages", feedback: "The line carries 28800 bits in this interval, enough for 240 complete frames. Ten of the generated messages remain unfinished."},
      ],
      correct: 2,
    },
  },
  {
    week: "06", example: 2, after: 1,
    start: {
      prompt: "Take electrical input positive into the motor and positive shaft conversion in motoring. Before finding the terminal voltage, what does a negative current at positive speed establish under the given motor law?",
      options: [
        {text: "Electrical power must flow back to the source.", feedback: "Countertorque establishes braking. Copper losses could still consume the converted mechanical power, so terminal power needs a separate check."},
        {text: "The copper term must be negative.", feedback: "Copper loss is current squared times resistance. Reversing current leaves that term positive."},
        {text: "Electromagnetic conversion opposes the motion.", feedback: "The positive torque constant makes torque negative. Its product with positive speed is negative conversion power."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "Imagine a second steady-current instant at the same speed and resistance but with current −8 A. Neglect other losses. What happens at the electrical terminals?",
      options: [
        {text: "Voltage and terminal power are both zero.", feedback: "The resistance term is −8 V, canceling the +8 V induced voltage. The shaft then supplies the copper heat."},
        {text: "The motor exports 64 W electrically.", feedback: "That is the mechanical conversion magnitude at this current. Copper dissipation absorbs all of it."},
        {text: "The motor draws 64 W electrically.", feedback: "Copper heat is 64 W but does not have to come from the terminals. Mechanical work enters through the rotating shaft."},
      ],
      correct: 0,
    },
  },
  {
    week: "07", example: 2, after: 2,
    start: {
      prompt: "Model the unipolar bridge as alternating between +24 V and zero. In a periodic cycle, which average voltage constraint follows from the winding current returning to its starting value?",
      options: [
        {text: "Average terminal voltage must equal the induced voltage.", feedback: "This omits the steady resistive drop when the cycle carries a nonzero mean current."},
        {text: "Average inductor voltage must vanish.", feedback: "Integrating L di/dt over one period gives L times the net current change, which is zero."},
        {text: "The instantaneous inductor voltage must vanish for both switch positions.", feedback: "That would prevent any ripple. Periodicity constrains the integral over both positions together."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "The two switching intervals have the same duration and time constant. What fraction of the distance toward either interval’s equilibrium should one exact interval update cover?",
      options: [
        {text: "About 95.1%", feedback: "That is the fraction of the initial error remaining after one interval."},
        {text: "About 50%", feedback: "Equal durations describe the duty fraction. They do not determine how rapidly the current approaches an equilibrium."},
        {text: "About 4.88%", feedback: "The electrical time constant is L/R = 500 μs. Over 25 μs the closed fraction is 1 − exp(−25/500)."},
      ],
      correct: 2,
    },
  },
  {
    week: "08", example: 2, after: 1,
    start: {
      prompt: "During idle, take internal heat generation as zero while the same thermal path still cools the node toward ambient. Which start condition represents a settled repeating cycle?",
      options: [
        {text: "The starting rise equals the rise after both intervals.", feedback: "At a repeated cycle the full heating and cooling map must return the state to its initial value."},
        {text: "Every heating interval starts at ambient.", feedback: "A finite idle interval leaves a positive fraction of any previous temperature rise."},
        {text: "The node starts and ends each powered interval at 48 K rise.", feedback: "That value is a sustained-power equilibrium. It is not automatically reached during a short pulse."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keep the same two-fifths power duty but lengthen both parts of the cycle by the same factor. Under this linear model what happens to the periodic mean and crest as the intervals become very long?",
      options: [
        {text: "The mean and crest both approach a 48 K rise.", feedback: "The node also spends three fifths of every long cycle near the idle equilibrium. This limits the mean."},
        {text: "Mean 19.2 K, crest tending to 48 K.", feedback: "The cycle-integrated storage term vanishes. Mean generation stays fixed, while a very long powered interval approaches its own equilibrium."},
        {text: "Both approach 19.2 K because duty is fixed.", feedback: "Nearly constant temperature is the rapid-switching limit. Long intervals let the temperature approach each separate equilibrium."},
      ],
      correct: 1,
    },
  },
  {
    week: "09", example: 2, after: 1,
    start: {
      prompt: "Why pair the two passages at the same signed speed rather than choosing the largest acceleration and largest braking magnitudes anywhere in the trace?",
      options: [
        {text: "It makes the inertia term identical in both readings.", feedback: "The accelerations differ, so the inertia terms differ. That difference provides information about inertia."},
        {text: "It cancels the common resistance term.", feedback: "Matched speed makes the same resistance plausible under the stated model, leaving the torque change attributable to acceleration."},
        {text: "It ensures resistance is zero in both passages.", feedback: "Both passages have nonzero sliding speed. Resistance can be nonzero and still cancel in the comparison."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "A later trial has a constant additive torque-sensor offset of +0.02 N·m on both passages. With identical motions, how are the fitted inertia and inferred resistance affected?",
      options: [
        {text: "Both estimates increase.", feedback: "A common torque offset cancels from the numerator of the inertia calculation."},
        {text: "Inertia increases and resistance stays fixed.", feedback: "This would require a change in the torque difference. The offset is the same in both records."},
        {text: "Only resistance rises, by 0.02 N·m.", feedback: "The acceleration comparison preserves its slope. The intercept absorbs the common sensor error."},
      ],
      correct: 2,
    },
  },
  {
    week: "10", example: 1, after: 1,
    start: {
      prompt: "Assume the first automatic request adds feedforward, proportional action and a stored integral contribution before any new integral update. Which equality makes manual-to-automatic transfer continuous at that instant?",
      options: [
        {text: "The sum of all three terms equals the last manual command.", feedback: "The actuator sees the complete request, so continuity belongs to the total in amperes."},
        {text: "The integral contribution alone equals the manual command.", feedback: "The other two terms would then be added on top of the manual value."},
        {text: "The proportional contribution equals the manual command.", feedback: "The specified error and gain already fix this contribution. The remaining terms must be included in the balance."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Suppose the feedforward calibration is revised upward by 0.15 A at transfer, with the same manual target and measured error. What corresponding change preserves the initial match?",
      options: [
        {text: "Increase the stored contribution by 0.15 A.", feedback: "Both changes would raise the command, giving an unwanted 0.30 A increase."},
        {text: "Leave the stored contribution unchanged.", feedback: "The higher feedforward term would appear directly in the first request."},
        {text: "Decrease the stored contribution by 0.15 A.", feedback: "The two changes then sum to zero, preserving the total initial command."},
      ],
      correct: 2,
    },
  },
  {
    week: "11", example: 2, after: 1,
    start: {
      prompt: "If the requested arrival falls between controller updates, what does clamping the evaluation time to the requested end accomplish on its own?",
      options: [
        {text: "It bounds later requests at the endpoint.", feedback: "The path evaluator can return its final coordinate for any update after the end. It cannot schedule an additional update."},
        {text: "It inserts an update at the requested end.", feedback: "Clamping changes the argument used on an existing update. A separate scheduling rule would be needed to create a new one."},
        {text: "It interpolates continuously between held commands.", feedback: "The path is continuous, but the output here stays fixed between successive evaluations."},
      ],
      correct: 0,
    },
    pause: {
      prompt: "Keep the 5 ms update period and stretch the requested duration to 20 ms, with the same starting phase. What changes at the endpoint under the ideal command model?",
      options: [
        {text: "The endpoint remains delayed by one complete interval.", feedback: "The controller can present a value at the update itself. There is no extra application delay in the prompt."},
        {text: "The final command appears at the requested end.", feedback: "Twenty milliseconds is a multiple of the update period. A controller evaluation now occurs at that exact time."},
        {text: "The last held value reaches the endpoint one update early.", feedback: "At 15 ms the stretched continuous command has advanced only three quarters of its travel."},
      ],
      correct: 1,
    },
  },
  {
    week: "12", example: 2, after: 1,
    start: {
      prompt: "This supervisor requires a switch edge followed by a fresh index on a later sample. What does a single (1,1) edge snapshot establish about physical order?",
      options: [
        {text: "The switch came first because its bit is listed first.", feedback: "The tuple position identifies the channel. It does not record which event arrived first."},
        {text: "One interval contains both edges in unknown order.", feedback: "A pair of flags records occurrence. Either ordering within the interval can lead to those flags."},
        {text: "The events were physically simultaneous.", feedback: "Events at distinct times can be collected into the same snapshot. The flags do not measure the time separation."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "If a programmer processes the switch first and then reuses the same snapshot to test for an index, what failure can this introduce?",
      options: [
        {text: "An extra interval of detection delay only", feedback: "Processing a second guard immediately can accept an event earlier, even when its required ordering has not been shown."},
        {text: "Loss of the switch edge in every isolated switch snapshot", feedback: "An isolated switch can still arm the model. The problem appears when both flags are already present."},
        {text: "Acceptance without a fresh index", feedback: "Changing state inside the snapshot creates a software order that the two measured flags never established."},
      ],
      correct: 2,
    },
  },
  {
    week: "13", example: 1, after: 1,
    start: {
      prompt: "Why can a time offset between two readings create a position discrepancy even when both instruments are exact?",
      options: [
        {text: "The earlier measurement has lower spatial resolution.", feedback: "Sampling earlier does not by itself change the resolution of a reading."},
        {text: "The time offset must act like a constant scale error.", feedback: "The position difference depends on motion during the gap and may change sign on reversal."},
        {text: "The two readings can correspond to different actual positions.", feedback: "A moving stage can travel between observations. Use the timestamps and a motion bound when comparing them."},
      ],
      correct: 2,
    },
    pause: {
      prompt: "A synchronized direction record now shows the stage moved only toward decreasing X throughout that gap. Keep the original static error allowance. What does this imply for the observed positive load-minus-motor residual?",
      options: [
        {text: "The motion term cannot explain the positive excess.", feedback: "Later physical position can only be lower or equal. The largest positive residual from the static terms is 30 μm, below the observed value."},
        {text: "The motion still adds the full speed-based allowance on the positive side.", feedback: "The absolute speed bound allows either direction before this extra record. The direction evidence removes forward travel."},
        {text: "The direction proves a specific sensor has a positive bias.", feedback: "The data challenge the assumed bounds. They do not isolate which measurement or model contribution is responsible."},
      ],
      correct: 0,
    },
  },
  {
    week: "14", example: 2, after: 1,
    start: {
      prompt: "Which quantities must refer to the same instant before the voltage check can decide whether this motion is feasible?",
      options: [
        {text: "Only the current amplitude and the motor force constant", feedback: "These establish force production, but induced and inductive voltage can impose a tighter limit."},
        {text: "Current, current rate and stage velocity", feedback: "Resistance, inductance and motion each require a voltage contribution. Their signed sum at one time must fit the drive."},
        {text: "The largest values of current, current rate and speed at any separate times", feedback: "Adding separate maxima can give a conservative screen. An excess of that sum alone need not occur on the trajectory."},
      ],
      correct: 1,
    },
    pause: {
      prompt: "With the required current now known, imagine the current rate were zero at this instant but the speed, inertia demand and resistance were unchanged. Which voltage term would disappear?",
      options: [
        {text: "The resistive drop", feedback: "Winding resistance consumes voltage at any nonzero current, even if that current is steady."},
        {text: "The induced voltage", feedback: "The stage still travels at the specified speed. The induced voltage follows speed in this model."},
        {text: "The inductive voltage", feedback: "The model gives this term as inductance times current rate. Only that product vanishes under the stated change."},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
