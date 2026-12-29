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
  '02-01-debug':({b})=>one(
    'An inspection stage travels right through stops at 2, 6 and 10 mm. Its display reads '+(b?'4, −4 and −12':'9, 11 and 13')+' mm. Which calibration model fits all three readings?',
    b?'Multiply the true position by −2 and add 8 mm.':'Halve the true position and add 8 mm.',
    [[b?'Double the true position and add one fixed offset.':'Reverse the direction of travel and add one fixed offset.',b?'The signal falls as the stage moves right. A positive gain of two would increase the reading.':'All displayed positions increase as the stage moves right. A reversed signal would decrease, even with an offset.','sign'],
     ['Keep the true scale and add one fixed offset.','An offset cancels between neighboring readings. The reported increments differ from the actual 4 mm steps.','origin'],
     [b?'Negate the true position and add 6 mm.':'Double the true position and add 5 mm.','This matches the first stop. Compare the next indicated step with the known travel.','slope']],
    'Check the sign of each indicated change before the size of the change.',
    'Divide one displayed increment by the corresponding true travel. Then use the first stop to recover the offset.',
    b?'The displayed increment is −8 mm for +4 mm of travel. A gain of −2 and offset of 4 − (−2 × 2) = 8 mm predict all three stops.':'The displayed increment is +2 mm for +4 mm of travel. A gain of one half and offset of 9 − 0.5 × 2 = 8 mm fit all three readings.'),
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
} satisfies Checks
