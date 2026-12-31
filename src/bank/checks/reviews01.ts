import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '01-01-concept':({b})=>one(
    b?'The roller display accepts a length per unit time. Which entry is a suitable feed speed?':'A camera records four quantities during a belt test. Which one belongs in the belt speed column?',
    b?'36 cm/min':'24 mm/s',
    [[b?'36 cm':'24 mm','The tape length gives only how far. A speed also needs a time interval.','dimension'],
     [b?'36 min':'24 s','A clock reading can supply the denominator. It carries no length.','dimension'],
     [b?'36 cm/min²':'24 mm/s²','A second division by time describes a change of speed per unit time.','dimension']],
    'Say the unit aloud, including each division.',
    'Look for exactly one length unit divided by exactly one time unit.',
    b?'A feed of 36 cm/min advances 36 cm in one minute at steady speed. Dividing by minutes twice would give acceleration.':'At a steady 24 mm/s the belt advances 24 mm each second. Length, time and acceleration each need a separate channel.'),
  '01-01-exit':({b})=>{
    const end=b?14.9:13.4,start=b?5:6,t=b?1.8:2
    const speed=(end-start)/t
    return calc(
      'A shuttle travels steadily from the '+start+' m mark to the '+end+' m mark in '+t+' s. What speed should a display calibrated in kilometers per hour show?',
      'km/h',speed*3.6,[
        [speed/3.6,'A meter each second covers 3.6 km in an hour. Check the direction of the conversion.','inversion'],
        [speed,'The number gives meters per second. Apply both the time and distance changes for the display.','time-base'],
        [end/t*3.6,'The shuttle begins beyond the zero mark. Subtract the starting reading to get its travel.','calibration']],
      'Compute the distance covered in the timed interval.',
      'Find the meters traveled in 3600 seconds before changing meters to kilometers.',
      'The shuttle travels '+fmt(end-start)+' m at '+fmt(speed)+' m/s. Over an hour that rate covers '+fmt(speed*3600)+' m, so the display reads '+fmt(speed*3.6)+' km/h.',
      {label:'Display speed',min:0,assumptions:'The shuttle follows a straight scale in one direction. Treat the given readings as exact.'})
  },
  '01-02-debug':({b})=>{
    const F=b?41:25,V=b?9:24,s=b?-1:1
    const H=s*Math.sqrt(F*F-V*V)
    return calc(
      'A load cell senses a cable pull of '+F+' N. Its upward component is '+V+' N and the cable pulls '+(b?'left.':'right.')+' Find the signed horizontal component, right positive.',
      'N',H,[
        [s*(F-V),'The two perpendicular components form a right triangle. Their magnitudes do not add directly to the total pull.','axis'],
        [-H,'The magnitude fits the triangle. Check which way the cable pulls along the horizontal axis.','sign']],
      'Treat the total force as the hypotenuse of a right triangle.',
      'Subtract the squared upward component from the squared total. Take the root before applying the direction sign.',
      'The horizontal magnitude is √('+F+'² − '+V+'²) = '+Math.abs(H)+' N. Its direction gives a signed result of '+fmt(H)+' N.',
      {label:'Horizontal component',assumptions:'The cable lies in the vertical plane of the load cell. Its only components are the horizontal and upward projections.'})
  },
  '01-02-mixed':({b})=>{
    const marks=b
      ?[['Pin',12,8],['P',15,12],['Q',21,16],['R',12,15],['S',5,8]] as const
      :[['Pin',8,10],['P',16,16],['Q',8,4],['R',2,10],['S',5,12]] as const
    const near=b?'P':'S',far=b?'Q':'P',vertical=b?'R':'Q',horizontal=b?'S':'R'
    return one(
      'A plate has four drill marks and one locating pin. Using the hole centers, which mark lies nearest the pin and which lies farthest?',
      near+' nearest, '+far+' farthest',[
        [near+' nearest, '+vertical+' and '+horizontal+' equally farthest','The two axial offsets give equal radii. Compare either one with the squared length of the larger diagonal.','magnitude'],
        [vertical+' nearest, '+far+' farthest','The x coordinates match at '+vertical+'. Include the separation in y before choosing the shorter radius.','component'],
        [horizontal+' nearest, '+far+' farthest','The y coordinates match at '+horizontal+'. Its horizontal offset still contributes to distance.','component'],
        [vertical+' and '+horizontal+' equally nearest, '+far+' farthest','Those two marks have equal radii. Compare them with the mark that has two small offsets.','ranking']],
      'Shift the origin of both axes to the center of the locating pin.',
      'Rank the sums of squared offsets. Taking square roots preserves their order.',
      'For P, Q, R and S the squared distances are '+(b?'25, 145, 49 and 49':'100, 36, 36 and 13')+' mm². The smallest belongs to '+near+' and the largest to '+far+'.',
      {figure:table(['Center','x (mm)','y (mm)'],marks.map(row=>[...row]),'Drill jig coordinates on a common grid.'),assumptions:'Use straight-line distances in the plane of the plate. The coordinate axes are perpendicular.'})
  },
  '01-03-concept':({b})=>{
    const t=b?3:2,d=b?5:4
    return one(
      'A carriage runs '+d+' m out in '+t+' s, then returns along the same rail in '+(t+1)+' s. Which pair gives the elapsed time and total travel?',
      (2*t+1)+' s and '+2*d+' m',[
        ['0 s and '+2*d+' m','Returning to the starting coordinate cancels the position change. The clock continues throughout the return.','origin'],
        [(2*t+1)+' s and 0 m','The end coordinate matches the start. The track still carried the carriage over two legs.','path']],
      'Track the clock and the distance counter separately.',
      'The first clock interval ends when the return begins. Both legs add positive length.',
      'The run takes '+t+' + '+(t+1)+' = '+(2*t+1)+' s and covers '+2*d+' m. Only the signed change in position cancels.',
      {assumptions:'There is no pause at the turnaround. The carriage moves in one direction on each leg.'})
  },
  '01-03-debug':({b})=>{
    const start=b?9:6,turn=b?13:8,end=b?2:1,path=2*turn-start-end,delta=start-end
    return one(
      'A cutter moves from the '+start+' mm mark to the '+turn+' mm mark and then back to the '+end+' mm mark. Two counters report travel and signed displacement, in that order. Which readings are consistent?',
      path+' mm, −'+delta+' mm',[
        ['−'+path+' mm, −'+delta+' mm','A direction belongs to displacement. The travel counter adds the length of every leg.','distance'],
        [path+' mm, +'+end+' mm','The final coordinate includes the initial offset. Displacement is the final reading minus the initial one.','reference'],
        [path+' mm, +'+delta+' mm','The cutter ends on the smaller side of its start. The net displacement must point toward decreasing coordinates.','sign']],
      'Check the signs of the two changes in position before adding them.',
      'Travel adds magnitudes. Displacement adds the signed changes, so it can also be read from just the endpoints.',
      'The cutter advances '+(turn-start)+' mm and retreats '+(turn-end)+' mm. Travel totals '+path+' mm. Displacement is '+end+' − '+start+' = −'+delta+' mm.',
      {assumptions:'Straight track, positive toward larger coordinates. The two strokes contain no other reversals.'})
  },
  '01-03-mixed':({b})=>{
    const t=b?6:4,s=b?3:4,d=t*s,dir=b?'left':'right',other=b?'right':'left'
    return one(
      'A rail trolley runs for '+t+' s. Its mean speed is '+s+' m/s and its mean velocity is '+(b?'−':'+')+s+' m/s. Right is positive. Which travel log could give both readings?',
      (d-5)+' m '+dir+', a pause, then 5 m '+dir,[
        ['2 m '+other+', then '+(d+2)+' m '+dir,'This route has the required displacement but travels an extra 4 m. Each reversal adds to the distance.','reversal'],
        [d/2+' m '+dir+', then '+d/2+' m '+other,'The path length fits. Returning to the starting point gives zero displacement and hence zero mean velocity.','distance'],
        [d+' m '+other+' with no stops','This route fits the speed. Check the direction given by the signed mean velocity.','sign']],
      'Multiply the two reported averages by the total time.',
      'Any reversal adds path length beyond the magnitude of the displacement. A pause adds no path length.',
      'Travel totals '+d+' m and displacement is '+(b?'−':'+')+d+' m. Every moving segment must go '+dir+'. A pause is consistent with those totals.',
      {assumptions:'Both averages include any pauses. Segment speeds and pause length can vary. The trolley stays on one straight track.'})
  },
  '01-04-apply':({b})=>{
    const seconds=b?.25:.5,g=9.8,v=g*seconds,sign=b?'+':'−',opposite=b?'−':'+'
    return one(
      'A jumping probe leaves the surface vertically. A camera identifies the crest of its flight. Find the signed velocity '+seconds+' s '+(b?'before':'after')+' the crest, with upward positive.',
      sign+fmt(v)+' m/s',[
        ['Zero vertical velocity','The velocity vanishes at the crest itself. The requested frame lies a finite time away.','turning-point'],
        [sign+g+' m/s','This speed change takes a full second under gravity. Scale the change to the actual time interval.','rate'],
        [opposite+fmt(v)+' m/s','The probe rises before the crest and falls after it. Check which side the camera selected.','sign']],
      'Reset the local clock to zero at maximum height.',
      'Velocity is −gt when t is measured from the crest. Times before the crest have negative t.',
      'The vertical velocity is zero at the crest. Using t = '+(b?'−':'')+seconds+' s relative to that instant gives v = −9.8t = '+sign+fmt(v)+' m/s.',
      {assumptions:'The probe is in free flight at the selected frame. Gravitational acceleration is 9.8 m/s² downward. Neglect air drag.'})
  },
  '01-04-concept':({b})=>one(
    'A bead is launched upward on a vertical guide. At its highest position the camera freezes one frame. The camera counts '+(b?'down':'up')+' as positive. With g = 9.8 m/s², which pair gives velocity and acceleration at that instant?',
    b?'0 m/s and +9.8 m/s²':'0 m/s and −9.8 m/s²',
    [['Both velocity and acceleration are zero.','The bead stops only for an instant. Its weight is still acting.','velocity-acceleration'],
     [b?'0 m/s and −9.8 m/s²':'0 m/s and +9.8 m/s²','Gravity points down. Check the camera’s positive direction first.','sign'],
     [b?'+9.8 m/s and 0 m/s²':'−9.8 m/s and 0 m/s²','The quoted 9.8 is an acceleration magnitude. The bead has no vertical speed at the turn.','velocity-acceleration']],
    'Ask which motion quantity must pass through zero to reverse direction.',
    'Choose the sign of gravity on the camera axis separately.',
    'Velocity passes through zero while acceleration continues downward. The camera therefore records zero velocity and '+(b?'+9.8':'−9.8')+' m/s².',
    {assumptions:'A stationary camera observes a frictionless vertical guide. After launch only gravity acts along the guide. Ignore air drag.'}),
  '01-04-debug':({b})=>{
    const initial=b?-2.5:7,t=b?.4:.35,result=initial-9.8*t
    return calc(
      'An unrestrained package leaves a hook traveling '+(b?'down at 2.5':'up at 7')+' m/s. The package shares that velocity at release. A camera samples it '+t+' s later. Find the signed vertical velocity then.',
      'm/s',result,[
        [-9.8*t,'This accounts for the change since release. The hook had already given the package a vertical velocity.','initial-condition'],
        [initial+9.8*t,'Gravity reduces the signed upward velocity even when the package is already moving down.','sign']],
      'Choose the sign of the release velocity before adding gravity’s contribution.',
      'Use v = v₀ − gt with the camera’s upward-positive axis.',
      'Gravity changes the vertical velocity by '+fmt(-9.8*t)+' m/s. Adding that increment to '+initial+' m/s gives '+fmt(result)+' m/s.',
      {label:'Vertical velocity',assumptions:'Take upward as positive and g = 9.8 m/s². Neglect air drag. The package is still in free flight at the sample time.'})
  },
  '01-04-exit':({b})=>{
    const t=b?.45:.8,initial=b?3:2
    const rows=[0,1,2].map(i=>[fmt(t+(initial+3*i)/10),initial+3*i])
    return one(
      'A latch releases a calibration mass from rest in an evacuated shaft. The timer displays zero at a separate trigger. Which interpretation of the downward speed log fits every reading?',
      'The latch opens at '+t+' s on the timer.',[
        ['The latch opens at '+fmt(t+.1)+' s on the timer.','Extrapolate the first speed back to zero at the measured rate. This timestamp leaves too little time for the first gain.','origin'],
        ['The latch opens at zero and the acceleration is '+fmt(initial/Number(rows[0][0]))+' m/s² throughout.','That acceleration reproduces the first point with a zero release time. Check whether it also reproduces the change between the next two points.','rate'],
        ['A growing drag force makes each speed gain smaller than the last.','Compare the increments over equal intervals. A growing upward resistance would make those gains shrink.','model-scope']],
      'Subtract successive readings on both columns. A clock offset cancels in these differences.',
      'Use the slope to calculate the time needed to reach the first recorded speed from rest. Subtract that duration from the first time.',
      'Every 0.3 s the speed increases by 3 m/s, giving 10 m/s². Reaching '+initial+' m/s takes '+initial/10+' s after release. The timer therefore read '+rows[0][0]+' − '+initial/10+' = '+t+' s at release.',
      {figure:table(['Timer (s)','Speed (m/s)'],rows,'One continuous drop after the latch opens.'),assumptions:'Take gravity as uniform and determine the acceleration from the measurements. The timer runs at the correct rate. Treat each velocity reading as exact.'})
  },
  '01-04-mixed':({b})=>one(
    'A padded carriage falls through air. A calibrated camera gives downward speeds of '+(b?'3, 6, 7 and 7.2':'2, 5, 10 and 17')+' m/s in four equally spaced frames. The model predicts a constant acceleration. Which finding would guide the next investigation?',
    b?'The speed gains shrink. Check for an upward resistance that grows with speed.':'The speed gains grow. Check for a changing drive force or another change in net force.',
    [['Move the zero of the time scale to the release frame.','Shifting every time by the same amount leaves each interval and each speed change untouched.','origin'],
     ['Reverse the positive direction on the speed plot.','Reversing the sign changes the direction of the increments without making them equal in magnitude.','sign'],
     ['Fit one new constant acceleration through the first and last points.','One fitted constant fixes the average but cannot reproduce unequal gains in equal times.','acceleration']],
    'Subtract successive speeds in time order.',
    'With equal frame spacing, equal changes in velocity would give equal interval accelerations.',
    b?'The gains are 3, 1 and 0.2 m/s. A growing resistance could explain why the average downward acceleration falls from one interval to the next. Check the force model before adjusting the clock origin.':'The gains are 3, 5 and 7 m/s. The average downward acceleration grows from one interval to the next. A shifted clock or a different constant acceleration cannot fit all four observations.',
    {assumptions:'Constant mass. All motion is downward during this record. The apparatus can apply forces in addition to weight. Treat the readings and frame intervals as exact.'}),
} satisfies Checks
