
import { book, calc, design, fmt, many, match, one, order, plot, sketch, slider, table, vector } from './author'
import type { Chapter } from './author'

const calculus='https://openstax.org/books/calculus-volume-1/pages/'
const trace='A single horizontal axis points right. Use seconds for time. Connect specified data with straight segments only when the question says so.'
const rate=book(calculus+'3-4-derivatives-as-rates-of-change',trace,{
  diagnostic:({b})=>one(
    `A camera plot has ${b?'time in milliseconds':'time in seconds'} on the horizontal axis and position in millimeters on the vertical axis. Which unit belongs on the slope readout?`,
    b?'mm/ms':'mm/s',
    [[b?'ms/mm':'s/mm','The plot rises in millimeters. Put that change above the change in time.','inversion'],
     ['mm','The vertical scale alone reports position. The slope also depends on how long the move takes.','dimension'],
     [b?'mm·ms':'mm·s','A product of axis units describes area under this plot. Slope uses division.','operation']],
    'Draw a slope triangle spanning two sample marks.',
    'Divide the vertical change by the horizontal change, keeping the axis units.',
    `The slope reports ${b?'millimeters per millisecond':'millimeters per second'}. Changing time units changes its numerical value.`),
  concept:({b})=>one(
    `A technician shifts every position sample by ${b?'−30':'15'} mm to zero a new camera mount. What changes on the velocity trace?`,
    'No change. Every position difference stays the same.',
    [['Every velocity shifts by the same numerical offset.','Subtract the two shifted endpoints of one interval. The offsets cancel.','origin'],
     ['Every slope becomes steeper.','A vertical translation moves the whole plotted line without tilting it.','slope'],
     ['Velocity is zero throughout.','Zeroing one reading keeps all the original motion between samples.','position-velocity']],
    'Move both ends of one slope triangle by the same distance.',
    'Form (x₂ + c) − (x₁ + c) and inspect the offset terms.',
    'A constant calibration offset moves the plot vertically. It contributes nothing to the difference quotient or the resulting velocity.'),
  apply:({pick})=>{
    const x=pick(14,22,9,35), v=pick(6,8,4,10), t=pick(3,4,5,2)
    return calc(
      'Find the signed average carriage velocity between the two marked observations.',
      'mm/s',-v,[
        [(x-v*t)/(t+1),'That quotient measures from an assumed origin. The trace starts at t = 1 s with a nonzero reading.','origin'],
        [v,'Read the line from earlier to later. A falling coordinate gives a negative rate.','sign'],
        [-v*t,'That is total travel with its sign. Divide by the elapsed interval.','dimension']],
      'Use the differences between the marked coordinates on both axes.',
      `The time interval is ${t+1} − 1 = ${t} s.`,
      `Position changes from ${x} to ${x-v*t} mm. The rate is (${x-v*t} − ${x}) / ${t} = ${-v} mm/s, toward the left.`,
      {label:'Average velocity',figure:plot('Time (s)','Position (mm)',[[1,x],[t+1,x-v*t]],'Line between two sampled positions.')})
  },
  debug:({b})=>one(
    `A display ${b?'doubles the height of':'halves the width of'} a motion plot with no change to its axis labels or the recorded coordinates. A technician says the motor now runs twice as fast. How should the claim be checked?`,
    'Use two time-position pairs in physical units.',
    [['Measure the line angle against the screen edge.','The display stretches the angle when the two axes scale differently.','axis-scale'],
     ['Count only the vertical pixels between frames.','A pixel’s physical scale changes when the plot is resized.','axis-scale'],
     ['Compare the final height with the origin of the window.','A nonzero starting coordinate would contaminate that reading.','origin']],
    'Resize the same plotted trace and keep your attention on the tick labels.',
    'Calculate Δx/Δt from the underlying samples instead of the apparent angle.',
    'A geometric stretch changes the number of pixels per unit. The carriage still traverses the same millimeters in the same seconds.',
    {purpose:'interpretation'}),
  exit:({pick})=>{
    const d=pick(12,18,24,30)
    return one(
      'Which interval has the largest speed magnitude? The carriage follows straight position segments between samples.',
      'From 3 to 4 s',
      [['From 0 to 3 s','That interval includes the largest displacement, but it also takes three seconds. Compare rates.','weighting'],
       ['From 4 to 6 s','Compare the change per second, including the final two-second duration.','weighting'],
       ['All three speeds match.','The logger sampled at unequal intervals. Divide each position change by the corresponding elapsed time.','slope']],
      'Look for the greatest absolute change per second, even on a falling segment.',
      `The three interval lengths are 3, 1 and 2 s. The second change is −${d/2} mm.`,
      `The speed magnitudes are ${d/3}, ${d/2} and ${d/4} mm/s. The short reverse move from 3 to 4 s is the fastest.`,
      {purpose:'interpretation',figure:table(['Time (s)','Position (mm)'],[[0,0],[3,d],[4,d/2],[6,d]],'Controller data with uneven sample spacing.')})
  },
  transfer:({pick})=>{
    const m=pick(60,84,48), t=pick(3,4,6), end=pick(120,155,100)
    return calc(
      `A dispenser’s supply tank holds ${end+m} g of paste at 10 s and ${end} g at ${t+10} s. All lost paste reached the part. Find the average delivery rate to the part, positive for material added.`,
      'g/s',m/t,[
        [-m/t,'The tank loses material while the part gains it. The sign belongs to the part.','boundary'],
        [m/(10+t),'The starting reading is already ten seconds into the run. Use the elapsed time between readings.','origin']],
      'Mark which body is gaining the measured paste.',
      'Use the supply loss over the time between the two readings.',
      `The part gains ${m} g in ${t} s. Its mean delivery rate is ${fmt(m/t)} g/s. The tank’s mass rate has the opposite sign.`,
      {label:'Delivery rate',assumptions:'No paste enters the supply tank during the interval. The line holds a constant mass of paste.'})
  },
  test1:({b,pick})=>{
    const v=pick(6,9,12), x=b?-4:5
    return calc(
      b?'The drive repeats a uniform step. Read both samples and predict the position at 6 s assuming that command continues.':
        'The carriage follows a straight position segment. Interpolate its position at 3 s.',
      'mm',x+(b?6:3)*v,[
        [(b?6:3)*v,'The first position is offset from zero. Anchor the predicted line to one sample.','origin'],
        [x+2*v,'That is one recorded position. Use the rate to move to the requested time.','slope']],
      'Determine the millimeters traveled per second from the two known points.',
      'Start at the sample at 2 s and add the slope times the time remaining.',
      `The rate is ${v} mm/s. Start at ${x+2*v} mm at 2 s, then add ${b?4:1} × ${v} mm to reach ${x+(b?6:3)*v} mm.`,
      {label:'Position',figure:b?table(['Time (s)','Position (mm)'],[[2,x+2*v],[4,x+4*v]],'Constant-speed controller samples.'):plot('Time (s)','Position (mm)',[[2,x+2*v],[4,x+4*v]],'Uniform drive segment.')})
  },
  test2:({b,pick})=>{
    const m=pick(20,24,32), n=b?-1:1
    return one(
      b?'Which change would reproduce the observed logger defect while leaving its time stamps alone?':
        'Which calibration change would reproduce the logged readings from the reference trace at the same times?',
      b?'The direction signal is reversed.':'Each millimeter is reported twice.',
      [[b?'Each millimeter is reported twice.':'The direction signal is reversed.','Check both the magnitude and the sign of each nonzero reading.','sign'],
       ['The encoder has a fixed zero offset.','An offset would give the same difference in every row, including the start.','origin'],
       ['The sensor is stuck at its first value.','The readings change from row to row. Compare the amount of change.','slope']],
      'Inspect the reading where the reference coordinate is zero, then compare the nonzero readings by ratio.',
      'A reversed signal has a scale factor −1. A doubled count has a scale factor +2.',
      `The origin agrees but every nonzero reading is scaled by ${b?'−1':'+2'}. The signed rate is scaled by that same factor.`,
      {purpose:'model',figure:b?plot('Reference (mm)','Logged (mm)',[[0,0],[m/2,-m/2],[m,-m]],'Logged reading paired with each reference coordinate.'):table(['Reference (mm)','Logged (mm)'],[[0,0],[m/2,n*m],[m,n*2*m]],'Paired position readings at the same instants.')})
  },
  mixed:({b})=>match(
    `The ${b?'optical tracker':'position encoder'} displays a line segment. Pair each segment with the motion it records.`,
    [['Flat above x = 0','Parked to the right'],['Straight and falling','Uniform leftward travel'],['Rising more steeply over time','Moving right and speeding up']],
    'A flat trace means the position stays fixed, even above the time axis.',
    'Compare two nearby coordinates to read the sign of motion.',
    'A positive slope indicates motion to the right. A growing positive slope means increasing speed.',
    'Zero slope means rest, a fixed negative slope means constant leftward velocity and an increasingly positive slope means faster rightward motion.'),
  exam:({b,pick})=>{
    const d=pick(12,20,30)
    return one(
      'The controller plots position against time. Which interval shows the carriage at rest while its coordinate is nonzero?',
      b?'0 to 1 s':'1 to 2 s',
      [[b?'1 to 2 s':'0 to 1 s','The position changes across this interval, so the carriage is moving.','slope'],
       ['2 to 3 s','The trace is sloped there. Passing through zero position is different from remaining still.','position-velocity']],
      'Read time from left to right and look for a run of equal heights.',
      'Rest requires zero change in position over a nonzero time interval.',
      `From ${b?'0 to 1':'1 to 2'} s the reading stays at ${d} mm. The other two segments have nonzero slopes.`,
      {purpose:'interpretation',figure:plot('Time (s)','Position (mm)',[[0,b?d:0],[1,d],[2,b?0:d],[3,-d]],'Three straight segments from the controller.')})
  }
})


const derivative=book(calculus+'3-1-defining-the-derivative',trace,{
  diagnostic:({b})=>one(
    `A tangent line is drawn at t = ${b?4:2} s on a smooth position trace. What does its slope tell you?`,
    `The signed velocity at ${b?4:2} s`,
    [['The total travel so far','A tangent touches a single instant. A full trip length requires the history of the path.','local-global'],
     ['The current position','The vertical coordinate gives position before a slope is drawn.','position-velocity'],
     ['The current acceleration','Acceleration comes from how the velocity slope of the position trace changes with time.','derivative-order']],
    'Read the units of rise divided by run on a position-time plot.',
    'Shrink a secant interval around the selected time. Its slope approaches dx/dt.',
    'The tangent slope is the instantaneous rate of change of position. Its sign gives direction at the marked time.'),
  concept:({b})=>one(
    `The carriage follows a smooth position curve with a horizontal tangent at t = ${b?3:2} s. Must the carriage reverse there?`,
    'No. Its velocity could reach zero and then keep the same sign.',
    [['Yes. Every horizontal tangent marks a reversal.','Look for a change in the slope’s sign on either side of the point.','slope'],
     ['No. A horizontal tangent always means a finite pause.','One instant at rest does not specify a whole flat segment.','local-global'],
     ['Yes, provided the position is positive.','The coordinate origin can move without changing the direction of travel.','origin']],
    'Sketch a path that flattens for an instant, then keeps climbing.',
    'A reversal needs a sign change in dx/dt. A zero derivative alone gives only an instant at rest.',
    `For x = (t − ${b?3:2})³ the derivative is 3(t − ${b?3:2})². It reaches zero once but stays nonnegative on both sides. The carriage keeps moving forward.`),
  apply:({pick})=>{
    const q=pick(3,4,2,5), t=pick(2,3,4,2), c=pick(4,6,5,7)
    const v=2*q*t-c
    return calc(
      `A focus stage follows x(t) = ${q}t² − ${c}t + 10 mm, with t in seconds. Find its signed velocity at ${t} s.`,
      'mm/s',v,[
        [q*t-c,'This is the average rate since t = 0. Differentiate the quadratic term before substituting the target time.','local-global'],
        [2*q*t,'The linear drift also contributes a constant rate.','derivative-order'],
        [v+10,'The 10 mm offset remains fixed. It adds no velocity.','origin']],
      'Find the rate of each term before inserting the time.',
      `The derivative of ${q}t² is ${2*q}t. The linear term contributes −${c}.`,
      `v(t) = ${2*q}t − ${c}. At ${t} s the stage moves at ${v} mm/s toward the right.`,
      {label:'Instantaneous velocity'})
  },
  debug:({b})=>one(
    `The position trace has a sharp corner at t = 1 s. Software reports zero velocity there by averaging the two neighboring slopes. Is that a derivative of the ideal trace?`,
    'No. The left and right slopes disagree.',
    [['Yes. Every turning point has a zero derivative.','A smooth turning point can have a horizontal tangent. This one has a corner.','smoothness'],
     ['Yes. Any centered slope equals the derivative.','The two one-sided slopes must approach the same value. Test each side independently.','local-global'],
     ['No. A position of zero is required for a derivative.','Shifting the plot vertically does not remove its corner.','origin']],
    'Place a ruler against each straight side of the corner.',
    'The derivative exists only if the two one-sided limits agree.',
    `The incoming slope is ${b?-8:8} mm/s and the outgoing slope is ${b?8:-8} mm/s. Their average is zero, but there is no single tangent at the ideal corner. A physical drive rounds the turn.`,
    {purpose:'interpretation',figure:plot('Time (s)','Position (mm)',[[0,0],[1,b?-8:8],[2,0]],'Straight segments meeting at a sharp reversal.')}),
  exit:({pick})=>{
    const t=pick(2,3,5,1), v=pick(12,18,8,16), c=pick(20,25,15,30), h=.1
    const left=c-v*h+.05,right=c+v*h+.05
    return calc(
      `Estimate the local speed with its direction at ${t} s using a centered difference across the nearest samples.`,
      'mm/s',v,[
        [2*v,'The two outer samples span 0.20 s even though each is only 0.10 s from the target.','time-base'],
        [v+.5,'That uses only the following interval. Include the point before the target as well.','one-sided']],
      'Take the reading just before the target and the one just after it.',
      'Subtract the two outer positions and divide by twice the sample step.',
      `(${fmt(right)} − ${fmt(left)}) mm / 0.20 s = ${v} mm/s. The positive slope points right. This is an estimate unless the trace shape is known.`,
      {label:'Centered velocity',figure:table(['Time (s)','Position (mm)'],[[t-h,fmt(left)],[t,c],[t+h,fmt(right)]],'Position samples equally spaced in time.')})
  },
  transfer:({pick})=>{
    const a=pick(8,6,10), b=pick(.4,.25,.5), t=pick(3,4,2)
    const rate=-a+2*b*t
    return calc(
      `A pressure logger fits p(t) = 100 − ${a}t + ${b}t² kPa over the first 5 s of a leak test. Find the signed pressure change per second exactly ${t} s after opening.`,
      'kPa/s',rate,[
        [-a,'That is the initial slope. The quadratic term changes the rate during the test.','initial-condition'],
        [-rate,'Pressure is falling at this instant. Keep the sign of the time derivative.','sign'],
        [-a+b*t,'That is the mean over the interval since opening. The requested reading is local.','local-global']],
      'The instrument needs the slope of its fitted pressure curve at one time.',
      `Differentiate the fit to obtain dp/dt = −${a} + ${fmt(2*b)}t.`,
      `At ${t} s, dp/dt = −${a} + ${fmt(2*b)} × ${t} = ${fmt(rate)} kPa/s. The pressure falls more slowly than it did at opening.`,
      {label:'Pressure rate',assumptions:'Time in seconds. Use the fit only on its stated interval.'})
  },
  test1:({b,pick})=>{
    const x=pick(20,30,40), v=b?-12:15, dt=pick(.1,.2,.05)
    return calc(
      b?`Use the tangent data to estimate position ${fmt(dt*1000)} ms later. Ignore higher-order terms.`:
        `A drive crosses x = ${x} mm with an instantaneous velocity of 15 mm/s. Predict its position ${fmt(dt*1000)} ms later using the tangent line.`,
      'mm',x+v*dt,[
        [v*dt,'This is the estimated displacement. Anchor the tangent at the measured starting coordinate.','initial-condition'],
        [x+v*dt*1000,'Convert the short interval to seconds before using a velocity in millimeters per second.','time-base']],
      'A tangent keeps the current slope over a short prediction interval.',
      'Use x(t + Δt) ≈ x(t) + v(t)Δt.',
      `Extend the tangent by ${dt} s. The predicted coordinate is ${x} + (${v}) × ${dt} = ${fmt(x+v*dt)} mm. An accelerating drive will curve away from this local estimate.`,
      {label:'Position estimate',...(b?{figure:table(['Current x (mm)','Tangent slope (mm/s)'],[[x,v]],'One motion control frame.')}:{})})
  },
  test2:({b,pick})=>{
    const d=b?pick(3,4,2):pick(2,3,4), k=b?8:6
    return calc(
      b?`A production camera needs a moment of rest. The fit is x(t) = at² + bt + c. Find the instant it reverses within the recorded 5 s.`:
        `A position command x(t) = 3t² − ${k*d}t + 60 mm runs for 5 s. Find the reversal time.`,
      's',d,[
        [2*d>5?d/2:2*d,'The derivative of the quadratic term has a factor of two. Set the resulting linear velocity to zero.','derivative-order'],
        [0,'Initial velocity is negative here. Inspect the coefficient of t in the position formula.','initial-condition']],
      'The stage moves left before the reversal and right afterward.',
      `Solve v(t) = ${k}t − ${k*d} = 0 and check that the root lies in the run.`,
      `The signed velocity changes from negative to positive at t = ${k*d}/${k} = ${d} s. The coordinate need not vanish at the turn.`,
      {label:'Reversal time',min:0,max:5,...(b?{figure:table(['a (mm/s²)','b (mm/s)','c (mm)'],[[k/2,-k*d,70]],'Position fit over the full run.')}:{})})
  },
  mixed:({b})=>one(
    `A ${b?'0.01 mm':'0.05 mm'} encoder jitters by one count. Halving the time between samples makes the velocity estimate noisier. Which effect explains that?`,
    'A similar position error is divided by a shorter time.',
    [['The shorter interval necessarily doubles true acceleration.','Changing the sampling schedule does not command the motor.','causality'],
     ['A derivative ignores measurement noise.','Subtract two nearly equal readings that each carry a small error.','noise'],
     ['The encoder’s length unit has changed.','The count still represents the same physical distance.','scale']],
    'Imagine the carriage locked while the readout changes by one count.',
    'The apparent speed from one spurious count is count length divided by sample period.',
    'One count over half the sampling interval gives twice the apparent speed. A local fit over several points can reduce this sensitivity at the cost of smoothing quick changes.',
    {purpose:'interpretation'}),
  exam:({b})=>one(
    `A brake test needs the instantaneous ${b?'acceleration':'velocity'} at a trigger time. The only available record is a smooth ${b?'velocity':'position'} curve. Which construction targets the requested value?`,
    'Fit the local slope around the trigger.',
    [['Integrate the full preceding trace.','An accumulated area has different units from the requested rate.','operation'],
     ['Join the first and final observations.','That secant averages over the whole run. The trigger may lie in a faster segment.','local-global'],
     ['Read the plotted height at the trigger.','The vertical coordinate reports the original variable. The test asks how fast it changes.','slope']],
    'Read the vertical-axis unit, then divide it by seconds.',
    'The slope of the tangent is the local time derivative.',
    `Find a local tangent to the ${b?'velocity':'position'} record at the trigger. Its slope estimates ${b?'acceleration':'velocity'} at that instant.`,
    {purpose:'model'})
})


const accumulation=book(calculus+'5-4-integration-formulas-and-the-net-change-theorem','For motion, positive velocity is rightward. Use straight segments between plotted vertices. Time increases to the right on all plots.',{
  diagnostic:({b})=>one(
    `A velocity chart stays at ${b?'−3':'2'} m/s for 4 s. Which physical quantity does the signed rectangle between trace and time axis represent?`,
    'Change in position',
    [['Final position even with an unknown start','A translation of the starting location leaves the velocity record unchanged.','initial-condition'],
     ['Acceleration','The horizontal velocity line has zero slope. Its rectangular area is nonzero.','operation'],
     ['Elapsed time alone','Check the product of the vertical and horizontal axis units.','dimension']],
    'Multiply the height of the rectangle by its width.',
    'Meters per second times seconds gives meters along the track.',
    `The signed product is ${b?'−12':'8'} m of displacement. A final position would also require the starting coordinate.`),
  concept:({b})=>one(
    `A velocity log encloses ${b?9:5} m above zero and the same magnitude below zero. The carriage starts at x = 4 m. Where does it finish?`,
    'At x = 4 m',
    [['At x = 0 m','The two areas cancel a change in position. Keep the starting coordinate.','initial-condition'],
     [`At x = ${b?22:14} m`,'Adding area magnitudes measures distance. The return stroke points in the opposite direction.','path'],
     ['There is no way to tell because the detailed shapes are unknown.','The net area is already specified. Different velocity histories can give the same displacement.','local-global']],
    'Keep a running coordinate, adding positive areas and subtracting negative ones.',
    'Final position equals starting position plus signed area.',
    'The positive and negative areas cancel exactly, so the carriage returns to 4 m. The unsigned distance records both strokes.'),
  apply:({pick})=>{
    const v=pick(4,6,8,5), d=pick(3,2,4,6), a=pick(1,2,1,2)
    const s=v*(a+d)
    return calc(
      'How far does the camera travel over the complete ramp, cruise and stop command?',
      'm',s,[
        [v*(2*a+d),'At either end the speed ramps through intermediate values. The peak rectangle includes empty space above the ramps.','integration'],
        [v*d,'The lens also moves while it speeds up and slows down. Include each triangular region.','integration']],
      'Cut the area under the trace into a rectangle and two triangles.',
      'The two equal triangles together make one rectangle of peak height and one ramp duration.',
      `Cruise adds ${v*d} m. The ramps together add ${v*a} m, giving ${s} m. All velocities are nonnegative so this is also the signed displacement.`,
      {label:'Travel',min:0,figure:plot('Time (s)','Velocity (m/s)',[[0,0],[a,v],[a+d,v],[2*a+d,0]],'Two straight ramps around a constant-speed segment.')})
  },
  debug:({b})=>one(
    `A logger integrates changing velocity by multiplying every sample by ${b?'0.10':'0.25'} s, even after several frames were dropped. Why can the position drift?`,
    'The rule assigns equal widths to unequal time intervals.',
    [['The area method works only at constant velocity.','Curved velocity traces also accumulate position. Each short slice needs an appropriate height and width.','integration'],
     ['The first reading must always be zero.','A moving start is allowed. Dropped frames change elapsed duration independently.','initial-condition'],
     ['Negative samples should all be positive.','That would accumulate distance and erase return motion.','path']],
    'Draw vertical boundaries at the actual time stamps.',
    'Use each measured Δt with its neighboring velocity readings. If the trace is linear between them, use their mean.',
    'A long gap spans more time than a short frame interval. Rebuild the intervals from the timestamps and state how the missing motion is approximated.',
    {purpose:'interpretation',assumptions:'The time stamps are accurate. Behavior between retained samples is not known exactly.'}),
  exit:({pick})=>{
    const v=pick(4,3,8), a=pick(2,4,3), t=pick(3,2,4), x0=pick(-5,4,7)
    const x=x0+v*t+a*t*t/2
    return calc(
      `A camera begins at x = ${x0} mm. Its programmed velocity is v(t) = ${v} + ${a}t mm/s for ${t} s. Find the final coordinate.`,
      'mm',x,[
        [x-x0,'That area gives the change in coordinate. Locate the first frame on the rail.','initial-condition'],
        [x0+(v+a*t)*t,'The last velocity applies only at the end. Use the mean velocity for this linear ramp.','weighting']],
      'Keep the initial position beside the area calculation.',
      `Integrating ${v} + ${a}t gives ${v}t + ${a/2}t² plus the initial coordinate.`,
      `x = ${x0} + ${v} × ${t} + ${a/2} × ${t}² = ${x} mm. The initial motion and the ramp both contribute.`,
      {label:'Final position'})
  },
  transfer:({pick})=>{
    const peak=pick(12,20,16), initial=pick(55,80,75), t=pick(4,6,8)
    return calc(
      `A reservoir starts with ${initial} L. Over ${t} min its only outlet rises linearly from zero to ${peak} L/min. What volume is left when the valve snaps shut?`,
      'L',initial-peak*t/2,[
        [peak*t/2,'That is the volume leaving during the ramp. Check the level remaining in the tank.','boundary'],
        [initial+peak*t/2,'The valve drains the tank. Follow the arrow across the reservoir boundary.','sign']],
      'A flow meter reads liters per minute. Set time along the bottom of a sketch of the discharge.',
      'The mean discharge is half the peak for this straight ramp. Subtract mean flow times duration.',
      `The outlet removes ${peak/2} × ${t} = ${peak*t/2} L. The level corresponds to ${initial-peak*t/2} L remaining.`,
      {label:'Volume left',min:0,assumptions:'One outlet, no inlet and no other storage or leakage.'})
  },
  test1:({b,pick})=>{
    const v=pick(2,3,4), w=b?2*v:v, t=b?2:3
    const s=2*v-t*w
    return vector(
      b?'Use the controller log to find the net position change and total path length. Assume immediate velocity changes.':
        `A carriage holds +${v} m/s for 2 s, then −${w} m/s for ${t} s. Find the net position change and the total path length.`,
      [['Position change','m',s],['Path length','m',2*v+t*w,{min:0}]],[
        [[2*v+t*w,2*v+t*w],'The reverse stroke subtracts position even as it adds to the path.','path'],
        [[s,Math.abs(s)],'The path count includes track covered a second time.','path']],
      'Compute each signed rectangle from its own duration and velocity.',
      'Use the signed sum for displacement. Add both magnitudes for distance.',
      `The strokes contribute +${2*v} m and −${t*w} m. Their sum is ${s} m, while their lengths add to ${2*v+t*w} m.`,
      b?{figure:table(['Interval (s)','Held velocity (m/s)'],[['0–2',v],['2–4',-w]],'Straight track, abrupt reversal.')}:{})
  },
  test2:({b,pick})=>{
    const v=b?pick(5,7,9):pick(4,6,8), dt=b?3:2, D=(dt+.5)*v
    return calc(
      b?`The motor must reach a net change of ${D} m. A 1 s rise and ${dt} s cruise are fixed. Use the required trace shape to choose the peak speed.`:
        `A one-second linear rise from rest is followed by ${dt} s at the peak speed, then an ideal immediate stop. Find the peak speed that gives ${D} m of total travel.`,
      'm/s',v,[
        [D/(dt+1),'The first second contributes half the peak-height rectangle.','integration'],
        [D/dt,'The carriage also advances during the ramp.','integration']],
      'Express each region under the command as a multiple of the unknown peak speed.',
      `Effective full-speed duration is ${dt} + 0.5 s.`,
      `The ramp and cruise cover (${dt} + 0.5)v meters for v in m/s. Dividing ${D} by ${dt+.5} yields ${v} m/s. An instantaneous stop is an ideal controller limit.`,
      {label:'Peak speed',min:0,...(b?{figure:table(['Time (s)','Velocity command'],[[0,'Zero'],[1,'Peak'],[dt+1,'Peak, then stop']],'Linear ramp to a steady cruise.')}:{})})
  },
  mixed:({b})=>order(
    `A ${b?'drive':'camera'} log contains irregular samples of signed velocity. Arrange these steps for finding the final position using a straight-line fit between samples.`,
    ['Sort the time-stamped samples.','Form adjacent intervals and their durations.','Multiply each interval’s mean endpoint velocity by its duration.','Sum the signed areas and add the initial position.'],
    'The signed sum can only be calculated after each interval’s contribution is available.',
    'Work from the raw time stamps toward one coordinate.',
    'Every trapezoid uses two adjacent heights and the interval between them.',
    'Sorting defines neighbors. Their time gaps set the widths. Mean endpoint velocity times width gives each signed area, which adds to the starting position.'),
  exam:({b,pick})=>{
    const k=pick(3,6,9), t=b?3:2
    const x=k*t**3/3
    return calc(
      `A scanner moves at v(t) = ${k}t² mm/s from 0 to ${t} s. What signed displacement does this command produce?`,
      'mm',x,[
        [3*x,'The endpoint speed overstates every preceding speed. Integrate the quadratic profile.','weighting'],
        [1.5*x,'The speed rises quadratically. A triangular estimate would require a straight ramp.','integration']],
      'Find a position function whose derivative is the given velocity.',
      'The integral of t² is t³/3 plus a constant. Subtract its value at zero.',
      `The signed area is ${k} × ${t}³/3 = ${x} mm. For a ramp that bends upward, the straight chord would overestimate this area.`,
      {label:'Displacement'})
  }
})


const optimum=book(calculus+'4-7-applied-optimization-problems','Each exercise is an idealized design problem. Use the stated feasible range including its endpoints. Hold unspecified constraints fixed.',{
  diagnostic:({b})=>one(
    `A camera must travel ${b?3:4} m without exceeding 2 m/s. The editor wants the shortest possible move. What is the objective?`,
    'Minimize elapsed time.',
    [['Minimize the distance traveled.','The marks fix the required travel. The editor wants to reduce the time between them.','objective'],
     ['Make peak speed equal to 2 m/s in every run.','The speed limit rejects faster moves. It does not rank every slower move.','constraint'],
     ['Minimize peak speed without regard to duration.','A very slow crawl would win that contest and miss the brief.','objective']],
    'Identify which quantity makes one acceptable take preferable to another.',
    'The position and speed rules decide whether a take is allowed. The editor compares take lengths.',
    'The objective is the elapsed time. The distance requirement and speed limit describe the feasible moves.',
    {purpose:'model'}),
  concept:({b})=>one(
    `The predicted drive loss decreases over the entire allowed interval ${b?'2 to 6':'3 to 8'} s. The curve has no stationary point there. Where is the minimum loss?`,
    b?'At 6 s':'At 8 s',
    [[b?'At 2 s':'At 3 s','A decreasing curve is higher at its earlier end. Follow the loss axis toward longer times.','slope'],
     ['No minimum exists.','The interval includes its two endpoints, even where the slope stays nonzero.','endpoint'],
     ['At the midpoint.','A midpoint has no special role on a one-way slope.','symmetry']],
    'Run a finger along the loss curve from the shortest to the longest allowed move.',
    'Endpoints remain candidates when no interior derivative vanishes.',
    `Loss keeps falling until the ${b?6:8} s boundary. The slope need not be zero at a constrained minimum.`),
  apply:({pick})=>{
    const d=pick(4,5,6,7)
    return design(
      `The camera must cover ${d} m with a triangular speed trace, starting and ending at rest. The controller accepts whole seconds only. Set the shortest duration with peak speed ≤ 2 m/s.`,
      'triangle',[d,2],[slider('Duration','s',2,10,1,2)],[d],[
        [[2],'The triangle is too narrow to cover the distance under this speed cap. Widen the time base.','constraint'],
        [[10],'This move is gentle enough, but a shorter one fits. Reduce the duration until the next step would cross the cap.','optimization']],
      'Keep the triangular area fixed as the duration changes.',
      `The peak equals 2 × ${d} m divided by the duration. Enforce the cap before minimizing time.`,
      `At ${d} s the peak is exactly 2 m/s. At ${d-1} s it would be ${fmt(2*d/(d-1))} m/s. The ${d} s command is the shortest admissible one.`,
      {purpose:'calculation'})
  },
  debug:({pick})=>{
    const min=pick(4,5,6)
    return one(
      `A drive model scores moves by J(t) = (t − 3)² + 2 with t in seconds. A solver returns 3 s because J′ = 0 there. The controller permits ${min} through 9 s. Which setting minimizes J on the controller?`,
      `${min} s`,
      [['3 s','The stationary point sits outside the permitted interval. Start with the allowed times.','constraint'],
       ['9 s','The cost rises as t moves farther above 3 s. Check the nearer boundary.','endpoint'],
       ['No feasible setting.','Every time inside the stated bounds is available. A stationary point is not required.','endpoint']],
      'Draw the permitted interval on the time axis of the parabola.',
      `For t ≥ ${min} the derivative 2(t − 3) is positive.`,
      `The lowest permissible time is ${min} s. J increases to the right there, giving the constrained minimum J = ${(min-3)**2+2}.`,
      {purpose:'interpretation'})
  },
  exit:({pick})=>{
    const r=pick(3,4,5), k=r*r
    return calc(
      `Choose move duration t in [1, 8] s to minimize the numerical cost J(t) = t + ${k}/t. The first term charges for time and the second for drive effort. Find the minimizing time.`,
      's',r,[
        [1,'The fastest move carries the largest effort penalty. Compare with an interior candidate.','objective'],
        [8,'The slowest move reduces the effort term, but the time term is largest.','objective']],
      'Compare stationary points and the two boundary values.',
      `J′(t) = 1 − ${k}/t². Set it to zero on the positive interval.`,
      `The feasible root is t = ${r} s. The derivative switches from negative to positive there, and J = ${2*r} is below both endpoint costs ${1+k} and ${fmt(8+k/8)}.`,
      {min:1,max:8,label:'Best duration'})
  },
  transfer:({pick})=>{
    const B=pick(24,32,40,36), x=B/4
    return calc(
      `A cable tray is folded from a sheet ${B} cm wide. Two equal vertical flanges of height h leave a flat base ${B} − 2h cm wide. Which h gives the largest open rectangular cross-sectional area? Ignore bend radii.`,
      'cm',x,[
        [B/2,'The two sides would consume the whole sheet, leaving no base.','endpoint'],
        [B/3,'Equal dimensions make a square. The same material supplies only three sides, so compare the actual areas.','geometry']],
      'Use the entire sheet width in a single expression for the open area.',
      `A(h) = ${B}h − 2h². Its derivative is ${B} − 4h.`,
      `Setting the derivative to zero gives h = ${x} cm. The base is ${2*x} cm. The area curve opens downward and both extreme folds enclose zero area.`,
      {min:0,max:B/2,label:'Flange height'})
  },
  test1:({b,pick})=>{
    const v=pick(3,4,5), a=b?2:1
    const d=v*(6-a)
    return calc(
      b?'A trapezoidal speed command must fit in the intervals shown. Find the largest possible travel if both ramps are linear.':
        `A 6 s move has a one-second linear rise, a four-second cruise, then a one-second linear stop. The peak speed may not exceed ${v} m/s. Find the maximum travel.`,
      'm',d,[
        [6*v,'This counts both ramps at full cruise speed. Inspect the triangles at the ends.','integration'],
        [(6-2*a)*v,'Motion during the ramps still contributes to the available distance.','integration']],
      'Maximum travel uses the largest admissible peak for this fixed profile.',
      'Each linear ramp has a mean speed half the peak. Combine both ramps with the cruise.',
      `The effective full-speed duration is ${6-2*a} + ${a} = ${6-a} s. At ${v} m/s this covers ${d} m. A lower peak reduces the area.`,
      {min:0,label:'Maximum travel',...(b?{figure:table(['Duration','Command'],[['2 s','From rest to peak'],['2 s','Hold peak'],['2 s','To rest'],['Speed cap',v+' m/s']],'Fixed six-second move.')}:{})})
  },
  test2:({b,pick})=>{
    const s=pick(1,2,3), D=b?10:8
    const best=D+s
    return one(
      b?'The motor must stay within both listed limits. Which candidate minimizes time?':
        `The move must use at most 12 J and keep peak speed at or below 2 m/s. Select the shortest feasible row.`,
      `${best} s`,
      [[`${best-1} s`,'The shortest row exceeds one limit. Check both columns before ranking times.','constraint'],
       [`${best+1} s`,'This row passes both limits. Compare it with the next shorter candidate.','objective'],
       [`${best+2} s`,'The lowest effort alone does not meet the objective. Rank by duration after filtering.','objective']],
      'Strike through each row that violates either bound.',
      'A value equal to a stated maximum still passes.',
      `The ${best-1} s option exceeds the ${b?'energy':'speed'} cap. The ${best} s row sits on both limits and is faster than the remaining feasible choices.`,
      {purpose:'interpretation',figure:b?table(['Setting','Time (s)','Energy (J)','Peak (m/s)'],[['Limit','—',15,3],['K',best+1,12,2],['L',best,15,3],['M',best-1,18,3],['N',best+2,11,2]],'Tested settings and maximum allowed energy and speed.'):table(['Time (s)','Peak (m/s)','Energy (J)'],[[best-1,2.5,11],[best,2,12],[best+1,1.8,10],[best+2,1.6,9]],'Measured settings for the same move.')})
  },
  mixed:({b})=>order(
    `A controller can only realize a finite set of ${b?'sample intervals':'ramp durations'}. Put the selection procedure in order to find the lowest-energy setting that satisfies both travel and speed rules.`,
    ['List the settings the controller can produce.','Evaluate speed and travel for each listed setting.','Discard rows that violate a limit.','Rank surviving rows by energy.'],
    'Comparing energy before checking travel and speed can favor an unusable command.',
    'Begin with settings the controller can represent.',
    'Feasibility uses speed and travel. The energy objective ranks the survivors.',
    'List the realizable settings, calculate the constraints, exclude the violations and compare energy among the remaining settings.'),
  exam:({b})=>one(
    `A faster command cuts travel time by ${b?10:15}% while raising energy use by ${b?20:25}%. Both commands satisfy every hard constraint. Without an objective or preference, which is the better design?`,
    'Neither can be ranked above the other from these facts alone.',
    [['The faster command must win.','A battery-powered rig may place more value on energy than on a shorter take.','objective'],
     ['The lower-energy command must win.','A fixed shooting window could justify a higher energy cost for a faster move.','objective'],
     ['Compare the two percentage changes and choose the larger.','A percent of energy and a percent of time need a common valuation before they can be combined.','dimension']],
    'Separate the hard limits from the ranking of feasible alternatives.',
    'One setting saves time and the other saves energy. Each gives up something the other preserves.',
    'One command improves time at an energy cost. A decision requires a priority, a budget or a value for the tradeoff. Both remain viable on the stated evidence.')
})

export default {'02-01':rate,'02-02':derivative,'02-03':accumulation,'02-04':optimum} satisfies Chapter
