import {decide as d, type Guides} from '../teaching'

export default [
  {
    id:'02-01',
    objective:'Read a signed average velocity from two frames and identify the motion that those frames leave out.',
    encounter:'A camera rolls toward an actor for four seconds. The editor trims a second from each end of the shot. A caption still gives the average speed for the whole take.',
    prediction:d(
      'Can the shorter cut have a higher average speed even with the motor command untouched?',
      'Yes, the cut can omit the slow start and stop.',
      'No, the drive still follows the same command.',
      'On the original command the lens rolls 2 m in 4 s. The middle two seconds account for 1.40 m, so the cut averages 0.70 m/s against 0.50 m/s for the whole take. A reversal would make the two endpoint marks alone insufficient for speed.',
      'Compare one second at the start with one second in the middle. In which interval does the lens roll farther?'
    ),
    investigate:'Reset the experiment. Under Measure over, compare Average speed for Whole move and Middle half. Keep Middle half selected. Write down First mark and Last mark, then move Starting mark to 3 m. Which readings changed?',
    explain:[
      'Open Position of the lens. Each row pairs a time with a location. Put two such points on a position–time graph and join them. The line joining them is a secant. Its slope is the velocity a second camera would need to match both frames at a constant rate.',
      'Subtract the earlier position from the later one, keeping both signs. Divide that change by elapsed time. A negative slope means the lens finished farther left than it started.',
      'Compare the Back to the start preset with a stationary lens. The two endpoint marks alone cannot distinguish them. To quote average speed, count the entire distance rolled, including the trip back. To quote average velocity, keep the signed change in position.',
    ],
    reason:d(
      'Both tape readings rise by 3 m. Why does the slope stay put?',
      'Subtracting the two readings cancels the shared shift.',
      'The motor must make a matching change to the elapsed time.',
      'In the middle half, 0.40 and 1.80 m become 3.40 and 4.80 m. Both pairs give a change of +1.40 m in 2 s. The relabeled track gives the same +0.70 m/s.',
      'Write the new readings as x₁ + 3 and x₂ + 3 before subtracting.'
    ),
    example:{
      brief:'Over the middle half of a 4 s take the lens moves from −0.75 m at 1 s to −0.30 m at 3 s. An intermediate frame shows its only turning point at −0.10 m. Compare average velocity with average speed.',
      estimate:'The last mark is to the right of the first. The average velocity should be positive. The wheels also have to roll back from the turn, so average speed should be larger.',
      model:'Take rightward as positive. Use the two-second edit window for both rates. The lens follows a straight track and reverses once inside that window.',
      steps:[
        'The signed change is −0.30 − (−0.75) = +0.45 m. Dividing by 2 s gives +0.225 m/s.',
        'Measure each leg on the tape. Going right gives −0.10 − (−0.75) = +0.65 m. Coming back gives −0.30 − (−0.10) = −0.20 m.',
        'Add the two lengths, 0.65 + 0.20 = 0.85 m. The average speed is 0.85 m / 2 s = 0.425 m/s.'
      ],
      result:'Average velocity is +0.225 m/s. Average speed is 0.425 m/s.',
      check:'The totals differ by twice the 0.20 m return. Without a return the two averages coincide. To check the edited take, choose Middle half of 4 s, start at −1.2 m and use 0.90, 0.30 and −0.60 m/s at the three markers.'
    },
    finish:{
      prompt:'On a tape increasing to the right, the camera passes 1.40 m at 1.25 s and 0.65 m at 3.75 s. Give the signed average velocity over that edit.',
      unit:'m/s',answer:-.30,tolerance:.001,
      hint:'The later mark is farther left. Divide the signed change by the duration of the edit.',
      solution:'The position change is 0.65 − 1.40 = −0.75 m. Only 3.75 − 1.25 = 2.50 s elapse in the edit. The quotient is −0.30 m/s.'
    },
    setup:d(
      'Two synchronized cameras share a ruler but record at different frame rates. Which comparison checks their average velocity readings for the moving dolly?',
      'Use positions at the same two instants on both recordings.',
      'Count the same number of frames in both recordings.',
      'Equal frame counts at different rates cover different time windows. A changing velocity can give different averages over those windows.',
      'A frame count becomes a time interval only after you use the recording rate.'
    ),
    reflect:'You can keep three position frames. What would the middle mark have to show, relative to the other two, to prove a reversal?',
    takeaway:'Give the time window with the rate. An average velocity can hide a trip past the final mark.',
    glossary:[
      ['Secant','Straight line through two points of a curve. Its slope on the position plot is an average velocity.'],
      ['Elapsed time','Later timestamp minus earlier timestamp, measured here in seconds.'],
      ['Average speed','Total track distance divided by the elapsed time, including any return travel.']
    ]
  },
  {
    id:'02-02',
    objective:'Estimate velocity at one instant and decide whether the acceleration also has a single value there.',
    encounter:'The shutter clicks as the controller switches from one velocity ramp to the next. The photographer cares about motion blur. The drive technician wants to know how much torque the motor needs at that same instant.',
    prediction:d(
      'At the exact switch from one velocity ramp to another, can the lens have a well-defined velocity?',
      'Yes, both ramps can meet at the same velocity.',
      'No, any switch in acceleration breaks the velocity trace.',
      'Two straight velocity segments can share an endpoint while their slopes differ. At the first marker both give +0.80 m/s for the suggested settings, even though the drive switches from speeding up to slowing down.',
      'Cover the trace after the switch. Read the height just before it. Now uncover the right side and check whether its first point starts at that height.'
    ),
    investigate:'Set Move time to 4 s and Shutter time to 25%. Put the run slider at 100% to reach that shutter setting. Check that the Shutter time reading is 1 s. Set velocity at ¼ time to 0.80 m/s and at ½ time to 0.40 m/s. Reduce Time to each frame from 200 to 10 ms. Compare Earlier slope and Later slope, then the two accelerations.',
    explain:[
      'For the incoming velocity, compare the lens position just before the click with its position at the click. For the outgoing velocity, use the click and a later frame. Each estimate still covers an interval.',
      'Move the frames closer. When both position slopes approach one value, that value is the instantaneous velocity, written dx/dt. It is the slope of the tangent to the position curve.',
      'Read the velocity samples in time order. The slope of velocity against time is acceleration, dv/dt. A corner there can have two distinct slopes even while the position curve has one smooth tangent.',
      'Try the first ramp of the worked case. With the origin at the start, x = ct² and c = 0.30 m/s². Keep both frames on that ramp. The position change over time h is c[(t + h)² − t²] = 2cth + ch². Divide by h to get 2ct + ch. As h shrinks toward zero the slope approaches 2ct.'
    ],
    reason:d(
      'After a velocity peak the slope turns negative. When does the lens begin moving left?',
      'When the velocity itself drops below zero.',
      'As soon as the slope of velocity turns negative.',
      'A negative acceleration first removes rightward velocity. The lens can keep moving right for a substantial distance while its speed falls.',
      'Compare the sign of Local velocity with the sign of Acceleration after. Which one tells you the direction of travel?'
    ),
    example:{
      brief:'Start a 4 s move from rest. At 1, 2 and 3 s set velocities to +0.60, −0.20 and +0.10 m/s respectively. At the 1 s shutter, position is 0.300 m. The frames at 0.9 and 1.1 s read 0.243 and 0.356 m. Estimate both position slopes and compare the acceleration on each side.',
      estimate:'The command peaks at +0.60 m/s. The two short-interval averages should lie just below that peak, even on the braking side.',
      model:'Use the continuous command with straight velocity ramps. The two frame intervals each last 0.100 s. Treat the positions as exact command values.',
      steps:[
        'Before the click, (0.300 − 0.243) m / 0.100 s = +0.57 m/s.',
        'After the click, (0.356 − 0.300) m / 0.100 s = +0.56 m/s. The camera is still moving right as it slows.',
        'From rest to +0.60 m/s in the first second gives +0.60 m/s². From +0.60 to −0.20 m/s in the next second gives −0.80 m/s².'
      ],
      result:'Both position slopes approach +0.60 m/s at the shutter. The two changes in velocity give different slopes, so the ideal command has no single acceleration at the switch.',
      check:'At 10 ms the slopes become 0.597 and 0.596 m/s. The gap between them shrinks tenfold while the two acceleration limits stay 1.40 m/s² apart.'
    },
    finish:{
      prompt:'Take rightward as positive. A shutter opens at 2.00 s. The next frame, 40 ms later, shows a rightward change of 18 mm. Estimate the outgoing position slope in m/s.',
      unit:'m/s',answer:.45,tolerance:.001,
      hint:'Convert the displacement to meters and the frame interval to seconds.',
      solution:'0.018 m divided by 0.040 s gives +0.45 m/s. This is still an interval estimate.'
    },
    setup:d(
      'An encoder resolves only 0.1 mm. A very short frame interval leaves adjacent positions just one count apart. Which check should precede a claim about the tangent?',
      'Compare estimates over several frame intervals against the encoder resolution.',
      'Choose the shortest interval to keep the estimate closest to the shutter time.',
      'One count over 1 ms represents 0.10 m/s. Over 10 ms it represents 0.01 m/s. A short interval reduces the effect of changing speed but makes a count of uncertainty more costly.',
      'Calculate the velocity represented by one count over each interval.'
    ),
    reflect:'What would a physical motor have to do differently from this command at the acceleration switch?',
    takeaway:'Read velocity from the position slope and acceleration from the velocity slope. Check both sides of a join separately.',
    glossary:[
      ['Derivative','The limiting rate of change as a time interval tends to zero.'],
      ['Tangent','Line whose slope agrees with the derivative at the point of contact.'],
      ['One-sided limit','The value approached using points entirely before or entirely after the chosen time.']
    ]
  },
  {
    id:'02-03',
    objective:'Recover both final position and total wheel travel from a velocity plot that crosses zero between samples.',
    encounter:'The camera is back above its first tape mark. The wheel encoder says it rolled 1.60 m. The operator wants to reset it before the next take.',
    prediction:d(
      'Can a single take produce both readings if the wheel encoder accumulates total distance?',
      'Yes, if the return covers the full outward distance.',
      'No, returning to the start should unwind the wheel count.',
      'A distance counter adds the 0.80 m outward and the 0.80 m back. A signed encoder would subtract the return and finish at the original coordinate.',
      'Which wheel turns still count toward bearing wear when the carriage reverses?'
    ),
    investigate:'Load Equal lobes. Pause at 50% and compare Displacement with Distance. Move to the end and check which reading has fallen. Now load Two reversals. Track Leftward travel as you move slowly from 25% to 75%. Record when that counter starts and stops.',
    explain:[
      'Over a short interval the lens moves by roughly velocity times time. Add those signed changes over the take. As the largest time interval shrinks toward zero, the sum approaches the integral of velocity.',
      'Imagine a velocity–time graph. Each second of width times each m/s of height contributes a meter of area. On a straight ramp, signed area equals the interval times the average of its two endpoint velocities.',
      'A ramp through zero contains two triangles with opposite signs. They can cancel in displacement. Split the ramp at zero before counting both triangles positively for wheel travel.',
      'For an algebraic curve, find a function whose derivative gives the velocity. Evaluate that function at the two endpoints and subtract. For example, v = kt gives a change of kt²/2 from rest at time zero, the same as the triangle on the plot.'
    ],
    reason:d(
      'On a straight velocity ramp, why can the average of the two endpoint speeds overstate distance when direction changes?',
      'Speed dips to zero inside the interval.',
      'The time interval itself becomes shorter at the reversal.',
      'Joining two positive endpoint speeds with a single line bridges over the zero-speed dip. The actual speed trace has a corner there.',
      'Fold the negative part of the velocity plot upward and look at the shape that remains.'
    ),
    example:{
      brief:'For a 6 s take set the three equally spaced velocity markers to +0.60, −0.30 and −0.30 m/s. Start and finish at rest. Find the farthest right mark and the total wheel travel from a zero start.',
      estimate:'The lens peaks at twice the return speed but spends longer traveling left. It reverses between 1.50 and 3.00 s. Compare both areas before guessing the final mark.',
      model:'Each segment lasts 1.50 s. Velocity varies linearly between the commands. Count each direction separately before combining them.',
      steps:[
        'The first triangle adds ½ × 1.50 s × 0.60 m/s = 0.45 m.',
        'The next ramp falls by 0.90 m/s over 1.50 s. Zero lies 0.60/0.90 of the way along it, or 1.00 s into the ramp. The positive triangle adds ½ × 1.00 × 0.60 = 0.30 m, reaching x = 0.75 m at 2.50 s.',
        'During the remaining 0.50 s of that ramp the lens returns 0.075 m. The negative plateau returns 0.45 m, and the final triangle returns 0.225 m.',
        'Leftward travel is 0.075 + 0.45 + 0.225 = 0.75 m. The two directions cancel in position and add in distance.'
      ],
      result:'The lens turns at +0.75 m and stops at the zero mark after rolling 1.50 m.',
      check:'The four signed trapezoids give 0.45 + 0.225 − 0.45 − 0.225 = 0 m. The sum recovers the endpoint without locating the reversal. Set both negative commands to zero and distance equals displacement.'
    },
    finish:{
      prompt:'A different command accumulates 1.28 m to the right and 0.43 m to the left. The lens began at −0.60 m. Give its final coordinate.',
      unit:'m',answer:.25,tolerance:.001,
      hint:'The signed area gives a change in coordinate. Add the initial tape mark once.',
      solution:'The displacement is 1.28 − 0.43 = +0.85 m. The stop is at −0.60 + 0.85 = +0.25 m.'
    },
    setup:d(
      'Two wheel samples spaced 0.5 s apart read +0.4 and −0.4 m/s. What must you state before reporting an exact distance from those samples?',
      'How the velocity varied between the samples',
      'Only the instant the velocity crossed zero',
      'A straight ramp crosses zero halfway and covers 0.10 m. Hold each endpoint speed for 0.125 s and use the middle 0.25 s for the ramp. The zero crossing stays put, but the distance rises to 0.15 m.',
      'Compare a steady slope with a steeper central ramp between two short constant-speed intervals.'
    ),
    reflect:'Where would you put an extra encoder sample if the wheel travel mattered more than the endpoint?',
    takeaway:'An integral of velocity recovers signed travel. An integral of speed counts every turn of the wheels.',
    glossary:[
      ['Integral','Accumulation of small contributions across an interval. For velocity over time the contributions are displacements.'],
      ['Trapezoidal area','Interval width multiplied by the average of the two endpoint heights. Exact for a straight segment.'],
      ['Zero crossing','The instant a signed signal passes through zero and changes sign.']
    ]
  },
  {
    id:'02-04',
    objective:'Find the least peak speed that reaches a specified mark under a limit on acceleration.',
    encounter:'The camera needs to stop at a door just as it opens. The take is locked at four seconds. A gentler first ramp keeps the rig quiet but leaves the lens short of the mark.',
    prediction:d(
      'The camera starts and ends at rest. It accelerates at the limit until halfway, then brakes equally hard. Can a higher speed limit alone extend its reach in four seconds?',
      'No, the drive needs the whole second half to stop.',
      'Yes, the drive can run faster near the midpoint.',
      'Up to halfway the acceleration limit caps the speed from the start. After halfway the same bound works backward from the stop. Raising a speed limit above their meeting point leaves both ramps unchanged.',
      'Trace the fastest permitted start forward and the fastest permitted stop backward. Look at where they meet.'
    ),
    investigate:'Load At the speed ceiling. Keep the three markers fixed. Reduce the acceleration limit from 0.70 to 0.55 m/s² and compare Final position with Farthest stop. Now raise only the speed limit to 0.90 m/s. Check which reading follows the limits.',
    explain:[
      'The objective says what to improve. Here it is the peak speed. The stop mark, time and maximum acceleration are constraints. A command is feasible only if it satisfies all of them.',
      'With four equal intervals, each interior marker belongs to two trapezoids. Its two half contributions add to one interval width times its velocity. The end velocities are zero.',
      'Acceleration limits how far the first marker can rise from rest. The last marker must leave enough time to brake. Even a large speed allowance cannot raise either marker beyond that one-step change.',
      'At a smooth interior minimum the derivative vanishes. A peak shared by two markers can instead occur at a corner. Here the acceleration bounds give a direct test. Find the largest possible contribution from the outer markers and ask how much the middle one must supply.'
    ],
    reason:d(
      'At an acceleration limit of 0.55 m/s² the proposed command reaches 2.10 m while Farthest stop is smaller. How can those readings coexist?',
      'The proposed trace violates a drive limit.',
      'The integral must have omitted a full interval.',
      'The 0.70 m/s markers still command 2.10 m. With acceleration capped at 0.55 m/s², the first and last markers may reach only 0.55 m/s. Farthest stop falls to 1.80 m at a 0.70 m/s speed limit and reaches 2.00 m at 0.90 m/s.',
      'Check the first second. How much acceleration would it take to reach the proposed first marker from rest?'
    ),
    example:{
      brief:'Find the least possible peak speed for an exact 2.000 m move in 4.0 s. The drive allows 0.55 m/s² in either direction. Use the four equal intervals in the rig and set the speed allowance to 0.90 m/s.',
      estimate:'Cruising the entire way at 0.50 m/s would cover 2 m. Starting and ending at rest will require a higher peak.',
      model:'The controller joins the three adjustable velocities with straight ramps. For this calculation hit the center of the stop band exactly. Ignore jerk limits.',
      steps:[
        'Each interval lasts 1 s. Pair the two half-width contributions from each marker to get (v₁ + v₂ + v₃) × 1 s = 2.000 m. The velocities must sum to 2.00 m/s.',
        'The first marker can reach at most 0.55 m/s. The last can be no higher if the lens must brake to rest in one second.',
        'Together the outer markers can supply 1.10 m. The middle marker must therefore supply at least 0.90 m in its one-second area contribution.',
        'Set the markers to 0.55, 0.90 and 0.55 m/s. The four acceleration values are +0.55, +0.35, −0.35 and −0.55 m/s².'
      ],
      result:'A peak of 0.90 m/s reaches the exact mark. No lower peak works within this four-interval command and acceleration limit.',
      check:'The trapezoids add to 0.275 + 0.725 + 0.725 + 0.275 = 2.000 m. If a 10 mm undershoot is acceptable, a middle marker of 0.89 m/s reaches that edge of the band.'
    },
    finish:{
      prompt:'A 4 s move starts and ends at rest. It must advance exactly 1.80 m using four equal-duration linear velocity ramps. The outer markers are each fixed at 0.50 m/s. Take limits of 0.50 m/s² and 0.90 m/s. Find the required middle velocity.',
      unit:'m/s',answer:.8,tolerance:.001,
      hint:'Each marker contributes one second times its velocity. Subtract the two fixed contributions.',
      solution:'The outer pair contributes 2 × 0.50 m/s × 1 s = 1.00 m. The center supplies 1.80 − 1.00 = 0.80 m in its one-second share. Set 0.80 m/s. Both inner ramps need only 0.30 m/s² in magnitude.'
    },
    setup:d(
      'A camera must still cover 1.80 m from rest to rest. The take shrinks from 4.0 to 3.5 s, with limits of 0.50 m/s² and 0.90 m/s. Which calculation can rule out every four-interval command?',
      'Recompute the greatest feasible area with the shorter interval width.',
      'Scale the old marker velocities until their sum gives the requested area.',
      'Each interval lasts 0.875 s. The greatest allowed marker speeds are 0.4375, 0.875 and 0.4375 m/s. Multiplying their sum by 0.875 s gives only 1.53 m, even before rounding the command settings.',
      'Write the first marker’s ceiling as the smaller of the speed limit and the acceleration limit times one interval.'
    ),
    reflect:'Which requirement would you ask to change if even the maximum feasible area misses the camera mark?',
    takeaway:'Prove a lower bound on the peak, then show a command that actually reaches it.',
    glossary:[
      ['Feasible command','A set of marker values that meets the time, position and drive limits together.'],
      ['Active constraint','A limit met exactly by the current design, such as the acceleration on the first ramp here.'],
      ['Jerk','Rate of change of acceleration. A physical drive may need time to change from one ramp slope to another.']
    ]
  }
] satisfies Guides
