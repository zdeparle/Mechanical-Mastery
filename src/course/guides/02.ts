import {decide as d, type Guides} from '../teaching'

export default [
  {
    id:'02-01',
    objective:'Read a signed average velocity from two frames and identify the motion that those frames leave out.',
    encounter:'On a dolly shot the lens slides past the actor and backs up to frame the close-up. The editor keeps only the middle two seconds. The rate printed on the original take now describes the wrong stretch of track.',
    prediction:d(
      'Can the shorter cut have a higher average speed even with the motor command untouched?',
      'Yes, the cut can omit the slow start and stop.',
      'No, the drive still follows the same command.',
      'The average uses only the distance and elapsed time in the selected cut. A different pair of frames can give a different rate.',
      'Compare the first quarter, when the camera starts from rest, with the middle of the run.'
    ),
    investigate:'Reset the four-second move. Compare Average speed over Whole move and Middle half. With Middle half selected, write down First mark and Last mark. Set Starting mark to 3 m. Compare the new pair and the average velocity.',
    explain:[
      'Each dot on the position trace locates the lens at a particular time. Join two dots. The slope of that straight line gives the constant velocity that would connect the same marks in the same time. The line is called a secant.',
      'Subtract the earlier position from the later one, keeping both signs. Divide that change by elapsed time. A negative slope means the lens finished farther left than it started.',
      'A secant can cross a reversal without showing it. To quote average speed, count the entire distance rolled, including the trip back. To quote average velocity, keep the signed change in position.',
    ],
    reason:d(
      'Both tape readings rise by 3 m. Why does the slope stay put?',
      'Subtracting the two readings cancels the shared shift.',
      'The motor must make a matching change to the elapsed time.',
      'Only the labels on the track moved. The lens passes the same two physical marks at the same times.',
      'Write the new readings as x₁ + 3 and x₂ + 3 before subtracting.'
    ),
    example:{
      brief:'Over the middle half of a 4 s take the lens moves from −0.75 m at 1 s to −0.30 m at 3 s. An intermediate frame shows its only turning point at −0.10 m. Compare average velocity with average speed.',
      estimate:'The last mark is to the right of the first. The average velocity should be positive. The wheels also have to roll back from the turn, so average speed should be larger.',
      model:'Take rightward as positive. Use the two-second edit window for both rates. The lens follows a straight track and reverses once inside that window.',
      steps:[
        'The signed change is −0.30 − (−0.75) = +0.45 m. Dividing by 2 s gives +0.225 m/s.',
        'On the way to the turn, the lens travels 0.65 m. It then returns 0.20 m.',
        'The wheels roll 0.85 m in the cut. Dividing by the same 2 s gives 0.425 m/s.'
      ],
      result:'Average velocity is +0.225 m/s. Average speed is 0.425 m/s.',
      check:'The two totals differ by 0.40 m. That is twice the 0.20 m return, which enters one total positively and the other negatively. In the rig use −1.2 m as the start and 0.90, 0.30 and −0.60 m/s at the three markers.'
    },
    finish:{
      prompt:'A different edit runs from 1.25 to 3.75 s. The camera moves from the 1.40 m mark to the 0.65 m mark. Give its signed average velocity.',
      unit:'m/s',answer:-.30,tolerance:.001,
      hint:'The later mark is farther left. Divide the signed change by the duration of the edit.',
      solution:'The position change is −0.75 m in 2.50 s, giving −0.30 m/s.'
    },
    setup:d(
      'A second camera records at twice the frame rate. Which comparison checks whether the two cameras agree on the dolly velocity?',
      'Use positions at the same two instants on both recordings.',
      'Count the same number of frames in both recordings.',
      'Equal frame counts at different rates cover different time windows. A changing velocity can give different averages over those windows.',
      'A frame count becomes a time interval only after you use the recording rate.'
    ),
    reflect:'Which two frames would you keep if the operator needed evidence that the carriage actually reversed?',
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
    encounter:'The shutter opens just as the controller changes from speeding up to braking. The exposure depends on how fast the lens is still moving. The drive torque depends on how that speed is changing.',
    prediction:d(
      'At the exact switch from one velocity ramp to another, can the lens have a well-defined velocity?',
      'Yes, both ramps can meet at the same velocity.',
      'No, any switch in acceleration breaks the velocity trace.',
      'The drive can join two straight velocity segments at a common height while changing their slope. The lens keeps moving through the switch.',
      'Trace the height of the velocity command as you approach the join from each side.'
    ),
    investigate:'Use a 4 s move with the shutter at 25%. Set velocity at ¼ time to 0.80 m/s and at ½ time to 0.40 m/s. Compare Earlier slope and Later slope. Change Time to each frame from 200 ms to 10 ms. Check both acceleration readings.',
    explain:[
      'For the incoming velocity, compare the lens position just before the click with its position at the click. For the outgoing velocity, use the click and a later frame. Each estimate still covers an interval.',
      'Move the frames closer. When both position slopes approach one value, that value is the instantaneous velocity, written dx/dt. It is the slope of the tangent to the position curve.',
      'Read the velocity samples in time order. The slope of velocity against time is acceleration, dv/dt. A corner there can have two distinct slopes even while the position curve has one smooth tangent.',
      'Inside a smooth ramp you can calculate the limit directly. For x = ct², expanding x(t + h) − x(t) gives 2cth + ch². Divide by h. As h shrinks to zero, the remaining velocity is 2ct.'
    ],
    reason:d(
      'After a velocity peak the slope turns negative. When does the lens begin moving left?',
      'When the velocity itself drops below zero.',
      'As soon as the slope of velocity turns negative.',
      'A negative acceleration first removes rightward velocity. The lens can keep moving right for a substantial distance while its speed falls.',
      'Find the horizontal zero line on the velocity plot. The sign of the height sets the direction.'
    ),
    example:{
      brief:'Program a 4 s move with marker velocities +0.60, −0.20 and +0.10 m/s. At the 1 s shutter, position is 0.300 m. The frames at 0.9 and 1.1 s read 0.243 and 0.356 m. Estimate both position slopes and compare the acceleration on each side.',
      estimate:'The command peaks at +0.60 m/s. The two short-interval averages should lie just below that peak, even on the braking side.',
      model:'Use the continuous command with straight velocity ramps. The two frame intervals each last 0.100 s. Treat the positions as exact command values.',
      steps:[
        'Incoming slope = (0.300 − 0.243)/0.100 = +0.57 m/s.',
        'Outgoing slope = (0.356 − 0.300)/0.100 = +0.56 m/s.',
        'From rest to +0.60 m/s in the first second gives +0.60 m/s². From +0.60 to −0.20 m/s in the next second gives −0.80 m/s².'
      ],
      result:'Both position slopes approach +0.60 m/s at the shutter. The ideal command has distinct left and right accelerations there.',
      check:'At 10 ms the slopes become 0.597 and 0.596 m/s. The gap between them shrinks tenfold while the two acceleration limits stay 1.40 m/s² apart.'
    },
    finish:{
      prompt:'A different shutter opens at 2.00 s. The next frame, 40 ms later, shows a rightward change of 18 mm. Find the outgoing slope in m/s.',
      unit:'m/s',answer:.45,tolerance:.001,
      hint:'Convert the displacement to meters and the frame interval to seconds.',
      solution:'0.018 m divided by 0.040 s gives +0.45 m/s. This is still an interval estimate.'
    },
    setup:d(
      'An encoder resolves only 0.1 mm. A very short frame interval leaves adjacent positions just one count apart. Which check should precede a claim about the tangent?',
      'Compare estimates over several frame intervals against the encoder resolution.',
      'Use the shortest possible interval because every shorter interval is more accurate.',
      'A one-count shift becomes a large rate when divided by a tiny time. Look for a range of intervals that resolves the motion while staying local.',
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
    encounter:'The camera is back above its first tape mark. The wheel encoder says it rolled a meter and a half. Before resetting the encoder, look at the portion of the drive command below zero.',
    prediction:d(
      'Can a single uninterrupted take produce both readings?',
      'Yes, if the return covers the full outward distance.',
      'No, a final position of zero means the wheels stayed still.',
      'Position records where the lens ended. A wheel counter that accumulates distance counts each pass across the track.',
      'Count the motion out to the farthest point and back as two trips.'
    ),
    investigate:'Load Equal lobes. Pause at 50% and compare Displacement with Distance. Move to the end and check which reading has fallen. Now load Two reversals. Track Leftward travel as you move slowly from 25% to 75%. Record when that counter starts and stops.',
    explain:[
      'Over a short interval the lens moves by roughly velocity times time. Add those signed changes over the take. The limiting sum as the intervals shrink is the integral of velocity.',
      'The graph gives each product an area. Horizontal width is seconds and vertical height is meters per second, so an area has units of meters. A straight ramp gives an exact trapezoid using the average of its endpoint velocities.',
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
      estimate:'The positive ramp is taller than the negative plateau but lasts less time. The reversal falls between the first two markers.',
      model:'Each segment lasts 1.50 s. Velocity varies linearly between the commands. Count each direction separately before combining them.',
      steps:[
        'The first triangle adds ½ × 1.50 × 0.60 = 0.45 m.',
        'The next ramp falls by 0.90 m/s over 1.50 s. It takes 1.00 s to fall from +0.60 to zero. The positive triangle adds 0.30 m, reaching x = 0.75 m at 2.50 s.',
        'During the remaining 0.50 s of that ramp the lens returns 0.075 m. The negative plateau returns 0.45 m, and the final triangle returns 0.225 m.',
        'Leftward travel is 0.075 + 0.45 + 0.225 = 0.75 m. The two directions cancel in position and add in distance.'
      ],
      result:'The lens turns at +0.75 m and stops at the zero mark after rolling 1.50 m.',
      check:'The four signed trapezoids give 0.45 + 0.225 − 0.45 − 0.225 = 0 m. They recover the endpoint without locating the reversal.'
    },
    finish:{
      prompt:'A different command accumulates 1.28 m to the right and 0.43 m to the left. The lens began at −0.60 m. Give its final coordinate.',
      unit:'m',answer:.25,tolerance:.001,
      hint:'The signed area gives a change in coordinate. Add the initial tape mark once.',
      solution:'The displacement is 1.28 − 0.43 = +0.85 m. The stop is at −0.60 + 0.85 = +0.25 m.'
    },
    setup:d(
      'A wheel log jumps from +0.4 to −0.4 m/s between samples separated by 0.5 s. What must you state before reporting an exact distance from those samples?',
      'How the velocity varied between the samples',
      'Only the position of the tape zero',
      'The marker values do not locate the reversal or determine the enclosed area unless the path between them is specified. A linear command would cross zero halfway.',
      'Compare a straight ramp with a motion that waits at +0.4 m/s before braking sharply.'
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
      'Can a higher speed setting make up the shortfall if the drive is already at its acceleration limit for the entire first half?',
      'No, the drive has no time to reach the higher setting and still brake under the same limit.',
      'Yes, every increase in the speed setting increases the available travel.',
      'For a fixed symmetric acceleration bound, a drive that accelerates as hard as possible to halfway and brakes as hard as possible afterward already has the greatest attainable velocity at every instant.',
      'Trace the fastest permitted start forward and the fastest permitted stop backward. Look at where they meet.'
    ),
    investigate:'Load At the speed ceiling. Keep the three markers fixed. Reduce the acceleration limit from 0.70 to 0.55 m/s² and compare Final position with Farthest stop. Now raise only the speed limit to 0.90 m/s. Check which reading follows the limits.',
    explain:[
      'The objective says what to improve. Here it is the peak speed. The stop mark, time and maximum acceleration are constraints. A command is feasible only if it satisfies all of them.',
      'With four equal intervals, each interior marker belongs to two trapezoids. Its two half contributions add to one interval width times its velocity. The end velocities are zero.',
      'Acceleration limits how far the first marker can rise from rest. The last marker must leave enough time to brake. Even a large speed allowance cannot raise either marker beyond that one-step change.',
      'At a smooth interior optimum the derivative of an objective can vanish. A constrained optimum can also sit on a boundary. Here the first and last ramps run up against their limits before the center reaches the speed required for the shot.'
    ],
    reason:d(
      'At an acceleration limit of 0.55 m/s² the proposed command reaches 2.10 m while Farthest stop is smaller. How can those readings coexist?',
      'The proposed trace violates a drive limit.',
      'The integral must have omitted a full interval.',
      'Final position is the area of the proposed command. Farthest stop uses only commands the stated drive can execute. An infeasible proposal can reach beyond that bound on paper.',
      'Compare the proposed peak speed and peak acceleration with their respective limits.'
    ),
    example:{
      brief:'Find the least possible peak speed for an exact 2.000 m move in 4.0 s. The drive allows 0.55 m/s² in either direction. Use the four equal intervals in the rig and set the speed allowance to 0.90 m/s.',
      estimate:'Cruising the entire way at 0.50 m/s would cover 2 m. Starting and ending at rest will require a higher peak.',
      model:'The controller joins the three adjustable velocities with straight ramps. For this calculation hit the center of the stop band exactly. Ignore jerk limits.',
      steps:[
        'Each interval lasts 1 s. The area rule makes the sum of the three marker velocities exactly 2.00 m/s.',
        'The first marker can reach at most 0.55 m/s. The last can be no higher if the lens must brake to rest in one second.',
        'Together the outer markers can supply 1.10 m. The middle marker must therefore supply at least 0.90 m in its one-second area contribution.',
        'Set the markers to 0.55, 0.90 and 0.55 m/s. The four acceleration values are +0.55, +0.35, −0.35 and −0.55 m/s².'
      ],
      result:'A peak of 0.90 m/s reaches the exact mark. No lower peak works within this four-interval command and acceleration limit.',
      check:'The trapezoids add to 0.275 + 0.725 + 0.725 + 0.275 = 2.000 m. If a 10 mm undershoot is acceptable, a middle marker of 0.89 m/s reaches that edge of the band.'
    },
    finish:{
      prompt:'A 4 s move starts and ends at rest. It must cover 1.80 m using four equal linear ramps. The outer markers are each fixed at 0.50 m/s. Take limits of 0.50 m/s² and 0.90 m/s. Find the required middle velocity.',
      unit:'m/s',answer:.8,tolerance:.001,
      hint:'Each marker contributes one second times its velocity. Subtract the two fixed contributions.',
      solution:'The outer pair contributes 1.00 m. The center supplies 0.80 m in its one-second share, so set 0.80 m/s. Both inner ramps need just 0.30 m/s².'
    },
    setup:d(
      'The take loses half a second. Which calculation can rule out the whole family of four-interval commands before retuning individual markers?',
      'Recompute the greatest feasible area with the shorter interval width.',
      'Scale the old marker velocities until their sum gives the requested area.',
      'Shorter intervals reduce the allowable velocity changes as well as the width under each marker. The greatest feasible area accounts for both effects.',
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
