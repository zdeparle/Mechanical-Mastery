import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '02-01-apply':({b})=>{
    const from=b?64:19,to=b?16:75,time=b?7:5
    const delta=(time-3)*(to-from)/8
    return calc(
      'A stage follows a straight position–time segment from '+from+' mm at 3 s to '+to+' mm at 11 s. The timestamp at '+time+' s is missing its position. What reading belongs there?',
      'mm',from+delta,[
        [from,'This is the starting position. Multiply the velocity by the time elapsed from the first reading and include that change.','slope'],
        [delta,'A signed displacement measures change from the first position. The recorded coordinate includes the initial offset.','origin']],
      'Find the fraction of the whole time interval completed by the missing sample.',
      'Apply that fraction to the signed displacement, then restore the starting coordinate.',
      'The time fraction is '+(time-3)+'/8. The corresponding change is '+delta+' mm. Adding it to '+from+' mm gives '+(from+delta)+' mm.',
      {label:'Missing position',assumptions:'Uniform velocity between the two reported times. Increasing readings denote positive displacement.'})
  },
  '02-01-concept':({b})=>{
    const variable=b?'pressure':'temperature',unit=b?'kPa':'K',duration=b?'minute':'second',t=b?'min':'s'
    return one(
      'A recorder plots '+variable+' in '+unit+' vertically against time in '+(b?'minutes':'seconds')+' horizontally. Which unit belongs to the slope of the trace?',
      unit+'/'+t,[
        [unit+'·'+t,'Multiplying by the time unit gives the unit of area under the graph. The slope measures a change per unit time.','operation'],
        [t+'/'+unit,'A horizontal change divided by a vertical change describes the reciprocal slope.','inversion'],
        [unit,'The vertical scale alone describes a reading. Slope compares a change in the reading with elapsed time.','dimension']],
      'Read the graph from left to right. Which quantity changes as the clock advances?',
      'Write the units of a vertical difference divided by those of the horizontal interval.',
      'A slope gives a '+variable+' change per '+duration+'. Its unit is '+unit+'/'+t+'.',
      {assumptions:'The recorder has linear scales and uses the displayed units directly.'})
  },
  '02-01-debug':({b})=>one(
    'An inspection stage travels right through stops at 2, 6 and 10 mm. Its display reads '+(b?'4, −4 and −12':'9, 11 and 13')+' mm. Which calibration model fits all three readings?',
    b?'Multiply the true position by −2 and add 8 mm.':'Halve the true position and add 8 mm.',
    [[b?'Double the true position and add one fixed offset.':'Reverse the direction of travel and add one fixed offset.',b?'The signal falls as the stage moves right. A positive gain of two would increase the reading.':'All displayed positions increase as the stage moves right. A reversed signal would decrease, even with an offset.','sign'],
     ['Keep the true scale and add one fixed offset.','An offset cancels between neighboring readings. The reported increments differ from the actual 4 mm steps.','origin'],
     [b?'Negate the true position and add 6 mm.':'Double the true position and add 5 mm.','This matches the first stop. Compare the next indicated step with the known travel.','slope']],
    'Check the sign of each indicated change before the size of the change.',
    'Divide one displayed increment by the corresponding true travel. Then use the first stop to recover the offset.',
    b?'The displayed increment is −8 mm for +4 mm of travel. A gain of −2 and offset of 4 − (−2 × 2) = 8 mm predict all three stops.':'The displayed increment is +2 mm for +4 mm of travel. A gain of one half and offset of 9 − 0.5 × 2 = 8 mm fit all three readings.'),
  '02-01-mixed':({b})=>{
    const positions=b?[6,-3,-3,0,0]:[0,0,4,4,-2]
    const rows=positions.map((p,i)=>[2*i,p])
    return one(
      'The feed stage follows straight position–time segments between readings. Over which complete interval does its position stay fixed at a nonzero value?',
      b?'From 2 through 4 s':'From 4 through 6 s',[
        [b?'From 0 through 2 s':'From 6 through 8 s','The stage passes through zero here with a nonzero slope. The question requires it to stay still throughout the interval.','position-velocity'],
        [b?'From 4 through 6 s':'From 2 through 4 s','The adjacent flat interval ends at a corner. The position changes over this entire segment.','slope'],
        [b?'From 6 through 8 s':'From 0 through 2 s','This interval is indeed flat, but the stage is parked at the zero mark.','origin']],
      'Find every adjacent pair with exactly the same coordinate.',
      'A stationary interval has zero slope. Check its coordinate separately.',
      'The consecutive readings of '+(b?'−3':'4')+' mm at '+(b?'2 and 4':'4 and 6')+' s mark the stop away from zero. The other flat interval has position zero.',
      {figure:table(['Time (s)','Position (mm)'],rows,'Timed readings along a single rail.'),assumptions:'Use the exact piecewise linear record. Corner points mark instantaneous changes of commanded velocity.'})
  },
  '02-02-debug':({b})=>one(
    'A smooth position trace gives '+(b?'14, 12 and 9':'3, 6 and 10')+' mm at 0.8, 1.0 and 1.2 s. A technician wants the centered slope estimate of velocity at 1.0 s. Which calculation does that?',
    b?'(9 − 14)/0.4 = −12.5 mm/s':'(10 − 3)/0.4 = 17.5 mm/s',
    [['Sum the areas under both intervals.','Area under position against time has units mm·s. A velocity requires a slope.','operation'],
     [b?'(12 − 14)/0.2 = −10 mm/s':'(6 − 3)/0.2 = 15 mm/s','That interval ends at the trigger. A centered estimate uses observations on both sides.','interval'],
     [b?'Read 12 mm at the trigger.':'Read 6 mm at the trigger.','A graph height gives a position. Compare two position readings to estimate velocity.','slope'],
     ['Average the three positions.','A position average still has units of millimeters. No elapsed time appears in that calculation.','dimension']],
    'Mark the trigger, then look the same time to its left and right.',
    'Subtract the earlier outer position from the later one and use the full time between them.',
    'The symmetric interval runs from 0.8 to 1.2 s. Its duration is 0.4 s and its displacement is '+(b?'−5 mm, giving −12.5 mm/s.':'7 mm, giving +17.5 mm/s.')+' This is an estimate of the tangent slope.'),
  '02-02-exit':({b})=>{
    const speed=b?26:31,k=b?4:5,time=speed/(2*k)
    return calc(
      'A pick head follows x(t) = (12 + '+speed+'t − '+k+'t²) mm from 0 through 6 s, with time t in seconds. When does it change direction?',
      's',time,[
        [0,'The linear term sets a nonzero velocity at t = 0. A reversal requires that velocity to reach zero.','initial-condition'],
        [speed/k,'Differentiating t² produces 2t. Keep that factor in the velocity before solving for its zero.','derivative-order']],
      'The derivative of the position command gives the signed velocity.',
      'The two terms in velocity are a positive constant and a negative multiple of time.',
      'Velocity is '+speed+' − '+2*k+'t mm/s. It passes from positive to negative at t = '+speed+'/'+2*k+' = '+fmt(time)+' s, within the commanded interval.',
      {label:'Reversal time',min:0,assumptions:'The ideal actuator follows the given one-dimensional trajectory exactly. Positive x points right.'})
  },
  '02-03-concept':({b})=>{
    const v=b?-3:6,t=b?5:4
    return one(
      'A tape drive holds a signed velocity of '+v+' cm/s for '+t+' s. What does the signed area between this velocity trace and the time axis report?',
      'A displacement of '+v*t+' cm',[
        ['An acceleration of 0 cm/s²','The horizontal trace does have zero slope. Its rectangle still has a nonzero signed area.','operation'],
        ['Only a duration of '+t+' s','The width is a time. Multiplying by the vertical scale gives a length.','dimension'],
        ['A final tape position of '+v*t+' cm','The area measures a change. The absolute final coordinate also depends on the starting reading.','initial-condition']],
      'Write the units of rectangle height and width before multiplying.',
      'A signed velocity contributes motion in its own direction throughout the interval.',
      'The area is '+v+' cm/s × '+t+' s = '+v*t+' cm. This is the displacement. The initial position is unknown.',
      {assumptions:'Positive velocity moves the tape to the right. The starting coordinate is unspecified.'})
  },
  '02-03-debug':({b})=>{
    const v=b?7:-5,start=b?4:3,end=b?7:9,d=v*(end-start)
    return one(
      'A scanner records a constant '+v+' mm/s from '+start+' s through '+end+' s. Which signed displacement should be added to the position accumulator for this segment?',
      d+' mm',[
        ['Zero displacement','A constant velocity has zero acceleration. Here its value is nonzero, so it contributes a nonzero area.','slope-area'],
        [v+' mm','That would cover one second. Subtract the initial timestamp from the final timestamp to find the full duration.','duration'],
        [-d+' mm','Retain the direction of the velocity. Time increases over this entire interval.','sign']],
      'Mark the beginning and end of this interval on the time axis.',
      'Multiply the signed height by the width of the rectangle, using elapsed seconds.',
      'The segment lasts '+(end-start)+' s. It adds '+v+' × '+(end-start)+' = '+d+' mm to the accumulated coordinate.',
      {assumptions:'Rightward motion is positive. Both times refer to the same clock.'})
  },
  '02-04-concept':({b})=>one(
    'A fixture must hold a sample for '+(b?'at least':'at most')+' 4 s. Among admissible programs choose the one with the lowest electrical energy. How does the controller use the 4 s rule?',
    b?'Keep programs lasting 4 s or longer.':'Keep programs lasting 4 s or less.',
    [['Keep only holds lasting exactly 4 s.','The boundary is included, and other durations on one side of it also pass.','bound'],
     ['Pick the shortest hold regardless of energy.','Duration limits eligibility. Energy ranks the eligible programs.','objective'],
     [b?'Keep programs lasting 4 s or less.':'Keep programs lasting 4 s or longer.','Test the rule with a 3 s hold and a 5 s hold before committing to the inequality.','inequality']],
    'Separate the condition that rejects a program from the quantity used to rank it.',
    'The phrase “'+(b?'at least':'at most')+'” includes the endpoint.',
    b?'A minimum hold excludes durations below 4 s. Compare energy only among durations of 4 s or more.':'A maximum hold excludes durations above 4 s. Compare energy only among durations of 4 s or less.'),
  '02-04-debug':({b})=>one(
    'A cutter must finish in the shortest time with current at or below 5 A and runout at or below 20 μm. Which setup should the operator select?',
    b?'Setting N':'Setting P',
    [[b?'Setting P':'Setting R','This row finishes sooner, but one of the two readings exceeds its allowed maximum.','constraint'],
     [b?'Setting R':'Setting N','This row passes both limits. Compare its time with the other passing row before choosing.','objective']],
    'Mark the current and runout checks separately for each row.',
    'A value exactly equal to its limit passes. Exclude every row with even one failed check.',
    b?'P draws 6 A and fails even though it is fastest. N and R both pass. N finishes in 15 s, ahead of R at 17 s.':'R has 23 μm of runout and fails. P reaches the allowed current and finishes in 14 s, ahead of N at 16 s.',
    {figure:table(['Setting','Time (s)','Current (A)','Runout (μm)'],b?[['N',15,4,20],['P',12,6,14],['R',17,3,15]]:[['N',16,4,17],['P',14,5,19],['R',11,3,23]],'Three fictional trial records for the same cut.')}),
  '02-04-mixed':({b})=>{
    const rows=b?[['R',26,162],['S',32,150]]:[['R',20,130],['S',18,102]]
    return one(
      'Both motor settings finish the same move within all hard constraints. Only elapsed time and electrical energy matter. Smaller values are preferable for each. Which decision follows before any weights are chosen?',
      b?'R is quicker and S uses less energy. A choice needs a priority.':'S takes less time and uses less energy. Prefer S.',[
        [b?'R takes less time and uses less energy. Prefer R.':'S saves time but spends more energy. A choice needs a priority.','Follow the quicker setting across the row. Check the sign of its energy change relative to the other setting.','sign'],
        [b?'Prefer R solely because it finishes first.':'Wait for a trial that improves both values by equal percentages.',b?'Time alone cannot decide a two-objective problem when the faster drive uses more energy.':'Both improvements point the same way. They need not have equal percentages to establish a ranking.','objective'],
        ['Add seconds to joules and select the smaller total.','The sum changes its meaning with the choice of units. Compare the columns separately before applying any priorities.','dimension']],
      'Find the lower reading in each column separately.',
      'A tradeoff arises only if the quicker setting requires more energy.',
      b?'R saves 6 s but consumes 12 J more than S. Both settings are feasible, so deciding which improvement matters more requires a preference.':'S saves 2 s and 28 J relative to R. Each objective favors S, so the ranking does not depend on the relative weights.',
      {figure:table(['Setting','Time (s)','Energy (J)'],rows,'Measurements for one completed move.'),assumptions:'Both settings deliver the required motion. Take the listed readings as exact.'})
  },
} satisfies Checks
