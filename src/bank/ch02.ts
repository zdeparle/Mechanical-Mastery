import {withChecks} from './checks/attach'
import variations from './checks/variations02'
import reviews from './checks/reviews02'
import checks,{followups} from './checks/ch02'

import { book, twoApplications, examRetake, practiceRetake, calc, design, fmt, many, match, one, order, plot, sketch, slider, table, vector } from './author'
import { rateJump } from './relations'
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
  concept:twoApplications(({b})=>one(
    `A technician shifts every position sample by ${b?'−30':'15'} mm to zero a new camera mount. What changes on the velocity trace?`,
    'No change. Every position difference stays the same.',
    [['Every velocity shifts by the same numerical offset.','Subtract the two shifted endpoints of one interval. The offsets cancel.','origin'],
     ['Every slope becomes steeper.','A vertical translation moves the whole plotted line without tilting it.','slope'],
     ['Velocity is zero throughout.','Zeroing one reading keeps all the original motion between samples.','position-velocity']],
    'Move both ends of one slope triangle by the same distance.',
    'Form (x₂ + c) − (x₁ + c) and inspect the offset terms.',
    'A constant calibration offset moves the plot vertically. It contributes nothing to the difference quotient or the resulting velocity.'), ()=>one(
    'A time recorder reports every elapsed interval as twice its actual duration. The position channel is accurate. What happens to the measured slope of a moving carriage’s position record?',
    'Its magnitude halves and its sign stays the same.',
    [['It doubles with the time interval.','Elapsed time appears in the denominator. Compare the same displacement over a longer reported interval.','inversion'],
     ['It stays unchanged.','A constant shift in the time origin would cancel. This recorder stretches every interval.','origin'],
     ['Its sign reverses.','The readings are still in chronological order. Both elapsed times are positive.','sign']],
    'Use a move of one meter in one actual second.',
    'The ratio changes from Δx/Δt to Δx/(2Δt).',
    'The same signed motion appears to take twice as long. The inferred velocity has half the original magnitude in the same direction.')),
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
  debug:twoApplications(({b})=>one(
    `A display ${b?'doubles the height of':'halves the width of'} a motion plot with no change to its axis labels or the recorded coordinates. A technician says the motor now runs twice as fast. How should the claim be checked?`,
    'Use two time-position pairs in physical units.',
    [['Measure the line angle against the screen edge.','The display stretches the angle when the two axes scale differently.','axis-scale'],
     ['Count only the vertical pixels between frames.','A pixel’s physical scale changes when the plot is resized.','axis-scale'],
     ['Compare the final height with the origin of the window.','A nonzero starting coordinate would contaminate that reading.','origin']],
    'Resize the same plotted trace and keep your attention on the tick labels.',
    'Use the labeled coordinates of two samples to calculate Δx/Δt.',
    'A geometric stretch changes the number of pixels per unit. The carriage still traverses the same millimeters in the same seconds.',
    {purpose:'interpretation'}), ({pick})=>{
    const t=pick(3,4,6), start=pick(12,10,18), displacement=pick(9,20,24)
    return calc(
      `At the instant a stopwatch starts, a carriage is at ${start} mm. After ${t} s it is at ${start+displacement} mm. An operator divides the final coordinate by ${t}. Correct the mean velocity.`,
      'mm/s',displacement/t,[
        [(start+displacement)/t,'The starting coordinate already includes the offset from the datum. Subtract it before forming the rate.','origin'],
        [-displacement/t,'The later coordinate is larger. The motion has positive mean velocity.','sign']],
      'Locate the origin on the rail and the point where the timing began.',
      'Use final position minus starting position over elapsed time.',
      `The carriage advances ${displacement} mm during the ${t} s interval. Its mean velocity is +${displacement/t} mm/s. Moving the rail datum changes both coordinates by the same amount.`,
      {purpose:'interpretation',label:'Mean velocity'})
  }),
  exit:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const dt=pick(4,5,3), distance=pick(20,30,18)
    return one(
      'A stage has three constant-speed legs. Which leg has the largest speed magnitude? Use the duration of each leg.',
      'The first leg, moving left.',
      [['The last leg, moving right.','It covers the greatest distance but takes several seconds. Compare the distance per second.','slope'],
       ['The middle leg, moving right.','This leg has a positive slope. Compare its magnitude with the steep negative slope too.','sign'],
       ['The first and last legs tie.','Compute each speed separately using its own time interval.','time-base']],
      'Read each change of position between adjacent samples. The intervals are unequal.',
      'Compare absolute displacement divided by duration on each leg.',
      `The speed magnitudes are 8, 4 and ${fmt(distance/dt)} mm/s. The fastest move is the leftward one. Its velocity is −8 mm/s.`,
      {purpose:'interpretation',figure:table(['Time (s)','Position (mm)'],[[0,12],[1,4],[3,12],[3+dt,12+distance]],'Straight motion between adjacent samples.')})
  }),
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const duration=pick(90,120,75), drop=pick(9,16,15), start=pick(83,69,77), v=-60*drop/duration
    return calc(
      'An oven logger starts late. Use its first and last readings to report the signed average rate of temperature change in kelvins per minute.',
      'K/min',v,[
        [-v,'The temperature falls over this interval. Use the later reading minus the earlier one.','sign'],
        [v/60,'That rate uses a one-second interval. How much change would accumulate in one minute?','time-base'],
        [-60*drop/(duration+30),'The first sample comes after the timer starts. Use the time separating the samples.','origin']],
      'The timer’s zero and the first observation are different events.',
      'Subtract the two time stamps. Divide the temperature change by the elapsed minutes.',
      `The logger records a change of −${drop} K over ${duration} s, or ${fmt(duration/60)} min. Their ratio is ${fmt(v)} K/min. A Celsius degree and a kelvin have the same size for a change.`,
      {label:'Mean temperature rate',figure:table(['Elapsed time (s)','Oven (°C)'],[[30,start],[30+duration,start-drop]],'Two readings from one cooling cycle.'),assumptions:'Positive rate means warming. Use only the recorded interval.'})
  }),
  test1:({b,pick})=>{
    const v=pick(6,8,12), x=b?-4:5
    return calc(
      b?`A carriage passes ${x+2*v} mm at 2 s and ${x+4*v} mm at 4 s. Its velocity stays constant. Predict its position at 6 s.`:
        'The carriage follows a straight position segment. Interpolate its position at 3 s.',
      'mm',x+(b?6:3)*v,[
        [(b?6:3)*v,'The first position is offset from zero. Anchor the predicted line to one sample.','origin'],
        [x+2*v,'That is one recorded position. Use the rate to move to the requested time.','slope']],
      'Determine the millimeters traveled per second from the two known points.',
      'Start at the sample at 2 s and add the slope times the time remaining.',
      `The rate is ${v} mm/s. Start at ${x+2*v} mm at 2 s, then add ${b?4:1} × ${v} mm to reach ${x+(b?6:3)*v} mm.`,
      {label:'Position',figure:b?undefined:plot('Time (s)','Position (mm)',[[2,x+2*v],[4,x+4*v]],'Uniform drive segment.')})
  },
  test2:({b,pick})=>{
    if(pick(false,true)) {
      const end=pick(20,32,40), shift=pick(3,5,4)
      return one(
        b?'The carriage travels steadily during a calibration pass. Which fault reproduces all three logged positions?':
          `A carriage stops at 0, ${end/2} and ${end} mm. Its sensor reports ${shift}, ${end/2+shift} and ${end+shift} mm at those stops. Which fault reproduces all three readings?`,
        b?'The reported position stays frozen at zero.':'The sensor adds the same zero offset at every stop.',
        [[b?'The sensor adds a constant positive offset.':'The output is stuck at the first reading.',
          b?'A fixed offset would shift all readings together while preserving the change between stops.':'A frozen output would repeat the same coordinate. The readings increase by the reference interval.','origin'],
         ['The encoder reverses the direction of travel.','A reversal would turn an increasing coordinate into a decreasing one. Inspect the signed changes between stops.','sign'],
         ['The scale reads half the true travel.','A halved scale should still give a nonzero change equal to half the reference increment.','slope']],
        'Compare changes between consecutive readings before looking at the absolute positions.',
        b?'The reference position increases twice. Subtract the logged positions at the beginning and end of each leg.':
          'A position offset survives in each reading but cancels from a difference of two readings.',
        b?`The carriage covers ${end} mm while the logger reports zero throughout. A frozen output loses the entire change and would report zero velocity.`:
          `Each reading exceeds the reference by ${shift} mm. Each step still measures ${end/2} mm, so this fault shifts the origin while preserving the measured velocity.`,
        {purpose:'model',figure:b?plot('Reference (mm)','Logged (mm)',[[0,0],[end/2,0],[end,0]],'Calibration positions reported at three carriage stops.'):undefined})
    }
    const m=pick(20,24,32)
    return one(
      b?'Which change would reproduce the observed logger defect while leaving its time stamps alone?':
        `A calibration slide stops at 0, ${m/2} and ${m} mm. Its encoder reports 0, ${m} and ${2*m} mm in that order. Which change would reproduce the defect?`,
      b?'The direction signal is reversed.':'Each millimeter is reported twice.',
      [[b?'Each millimeter is reported twice.':'The direction signal is reversed.','Check both the magnitude and the sign of each nonzero reading.','sign'],
       ['The encoder has a fixed zero offset.','An offset would give the same difference at every position, including the start.','origin'],
       ['The sensor is stuck at its first value.','The readings change between positions. Compare the amount of change.','slope']],
      'Inspect the reading where the reference coordinate is zero, then compare the nonzero readings by ratio.',
      'A reversed signal has a scale factor −1. A doubled count has a scale factor +2.',
      `The origin agrees but every nonzero reading is scaled by ${b?'−1':'+2'}. The signed rate is scaled by that same factor.`,
      {purpose:'model',figure:b?plot('Reference (mm)','Logged (mm)',[[0,0],[m/2,-m/2],[m,-m]],'Logged reading paired with each reference coordinate.'):undefined})
  },
  mixed:twoApplications(({b})=>match(
    `A ${b?'camera':'position encoder'} records separate runs. Match each position trace to the motion it records.`,
    [['Flat above x = 0','Parked to the right'],['Straight and falling','Uniform leftward travel'],['Rising more steeply over time','Moving right and speeding up']],
    'A flat trace means the position stays fixed, even above the time axis.',
    'Compare two nearby coordinates to read the sign of motion.',
    'A positive slope indicates motion to the right. A growing positive slope means increasing speed.',
    'Zero slope means rest, a fixed negative slope means constant leftward velocity and an increasingly positive slope means faster rightward motion.'), ()=>match(
    'Three velocity histories share one rightward track axis. Match each history to the signed slope of the position trace.',
    [['Steady travel to the left','Constant negative slope'],['Speeding up to the right','Increasing positive slope'],['Coming to rest from the leftward direction','Negative slope tending to zero']],
    'A move to the left keeps a negative position slope even while it slows.',
    'Use direction for the sign and speed for the magnitude.',
    'Approaching rest makes the trace flatter. Gaining speed makes the trace steeper.',
    'A steady leftward move has fixed negative slope. Rightward acceleration from positive velocity steepens the rising line. A leftward stop flattens the falling line.')),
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
  concept:twoApplications(({b})=>one(
    `The carriage follows a smooth position curve with a horizontal tangent at t = ${b?3:2} s. Must the carriage reverse there?`,
    'No. Its velocity could reach zero and then keep the same sign.',
    [['Yes. Every horizontal tangent marks a reversal.','Look for a change in the slope’s sign on either side of the point.','slope'],
     ['No. A horizontal tangent always means a finite pause.','One instant at rest does not specify a whole flat segment.','local-global'],
     ['Yes, provided the position is positive.','The coordinate origin can move without changing the direction of travel.','origin']],
    'Sketch a path that flattens for an instant, then keeps climbing.',
    'A reversal needs a sign change in dx/dt. A zero derivative alone gives only an instant at rest.',
    `For x = (t − ${b?3:2})³ the derivative is 3(t − ${b?3:2})². It reaches zero once but stays nonnegative on both sides. The carriage keeps moving forward.`), ()=>one(
    'A smooth position trace slopes upward immediately before a turning point and downward immediately after. What does the instantaneous velocity do there?',
    'It passes from positive through zero to negative.',
    [['It stays positive because the position is positive.','A point’s height gives its position. Motion follows the local slope.','position-velocity'],
     ['It jumps directly from positive to negative.','A smooth turn admits a common tangent from both sides. A jump would require a corner.','continuity'],
     ['It reaches its largest positive value.','The highest position can occur where the trace is locally horizontal.','extremum']],
    'Follow a tangent as its contact point approaches the crest.',
    'Write the signs of the slopes on both sides. A smooth crest has a horizontal tangent.',
    'The rising trace has positive velocity. At the crest the tangent is level. The falling trace then has negative velocity.')),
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
  debug:twoApplications(({b})=>one(
    `The position trace has a sharp corner at t = 1 s. Software reports zero velocity there by averaging the two neighboring slopes. Is that a derivative of the ideal trace?`,
    'No. The left and right slopes disagree.',
    [['Yes. Every turning point has a zero derivative.','A smooth turning point can have a horizontal tangent. This one has a corner.','smoothness'],
     ['Yes. Any centered slope equals the derivative.','The two one-sided slopes must approach the same value. Test each side independently.','local-global'],
     ['No. A position of zero is required for a derivative.','Shifting the plot vertically does not remove its corner.','origin']],
    'Place a ruler against each straight side of the corner.',
    'The derivative exists only if the two one-sided limits agree.',
    `The incoming slope is ${b?-8:8} mm/s and the outgoing slope is ${b?8:-8} mm/s. Their average is zero, but there is no single tangent at the ideal corner. A physical drive rounds the turn.`,
    {purpose:'interpretation',figure:plot('Time (s)','Position (mm)',[[0,0],[1,b?-8:8],[2,0]],'Straight segments meeting at a sharp reversal.')}), ({pick})=>{
    const t=pick(3,4,5), k=pick(4,5,3)
    return calc(
      `A controller fits x(t) = ${k}t² mm from startup. An analyst uses x/t for the live velocity at ${t} s. Give the instantaneous reading.`,
      'mm/s',2*k*t,[
        [k*t,'This secant joins startup to the target time. The increasing slope makes that mean smaller than the end rate.','mean-instant'],
        [2*k,'That is the constant acceleration in mm/s². The requested first derivative still depends on time.','derivative-order']],
      'Imagine a second sample approaching the target time along the same curve.',
      'Differentiate the square before putting in the time.',
      `The slope is ${2*k}t mm/s. At ${t} s the live reading is ${2*k*t} mm/s, twice the mean over the entire ramp.`,
      {purpose:'interpretation',label:'Instantaneous velocity'})
  }),
  exit:({pick})=>{
    const t=pick(2,3,5,1), v=pick(12,18,8,16), c=pick(20,25,15,30), h=.1
    const left=c-v*h+.05,right=c+v*h+.05
    return calc(
      `Estimate the signed velocity at ${t} s using a centered difference across the nearest samples.`,
      'mm/s',v,[
        [2*v,'The two outer samples span 0.20 s even though each is only 0.10 s from the target.','time-base'],
        [v+.5,'That uses only the following interval. Include the point before the target as well.','one-sided']],
      'Take the reading just before the target and the one just after it.',
      'Subtract the two outer positions and divide by twice the sample step.',
      `(${fmt(right)} − ${fmt(left)}) mm / 0.20 s = ${v} mm/s. The positive slope points right. This is an estimate unless the trace shape is known.`,
      {label:'Centered velocity',figure:table(['Time (s)','Position (mm)'],[[t-h,fmt(left)],[t,c],[t+h,fmt(right)]],'Position samples equally spaced in time.')})
  },
  transfer:twoApplications(({pick})=>{
    const a=pick(8,6,10), c=pick(.4,.25,.5), t=pick(3,4,2), k=pick(4,7,5.5)
    const p=100-a*t+c*t*t
    const {before,after,jump}=rateJump(-a,c,t,-k)
    return calc(
      `A valve switches at t = ${t} s. The logger resets its clock to τ = 0 at the switch. Find the signed jump in pressure rate, just after minus just before the switch.`,
      'kPa/s',jump,[
        [0,'Both fits reach the same pressure at the switch. Compare the slopes there as a separate check.','level-rate'],
        [-jump,'Check the subtraction order. Start with the slope on the reset clock and subtract the incoming slope.','rate-order'],
        [a-k,'The first fit starts at t = 0. Its slope changes before the switch. Use the time on the original clock for that side.','clock-origin'],
        [before,'That is the rate just before switching. The change also depends on the tangent at the start of the second fit.','incoming-rate'],
        [after,'This is the outgoing slope alone. The rate has a value on each side of the switch.','rate-change']],
      'Draw a tangent on each side of the switch. What time should you use for each slope?',
      `The incoming slope is −${a} + ${fmt(2*c)}t. On the reset clock, evaluate the outgoing slope at τ = 0.`,
      `The fits meet at ${fmt(p)} kPa. Just before switching, dp/dt = −${a} + ${fmt(2*c)} × ${t} = ${fmt(before)} kPa/s. The outgoing slope at τ = 0 is ${after} kPa/s. The jump is ${after} − (${fmt(before)}) = ${fmt(jump)} kPa/s. Pressure is continuous, but the two slopes disagree. There is no single derivative at the switch.`,
      {revision:2,label:'Jump in pressure rate',assumptions:'Both clocks run in seconds. Each pressure fit is valid on its own side of the switching instant.',
        figure:table(['Clock interval (s)','Pressure (kPa)'],[
          [`0 ≤ t ≤ ${t}`,`100 − ${a}t + ${c}t²`],
          ['0 ≤ τ ≤ 1',`${fmt(p)} − ${k}τ − 0.6τ²`]
        ],'Pressure fits on the original clock and the reset clock.')})
  }, ({pick})=>{
    const a=pick(12,15,18), k=pick(2,3,4), target=pick(4,6,8), t=(a-target)/k
    return calc(
      `During deposition the film thickness follows h(t) = (5 + ${a}t − ${k===2?'':k/2}t²) μm. The controller changes settings as soon as the growth rate falls to ${target} μm/s. When does it switch?`,
      's',t,[
        [a/k,'That is the instant growth stops. The control limit is a positive growth rate.','threshold'],
        [2*t,'That rate uses the whole interval from startup. The switch follows the slope at one instant.','mean-instant']],
      'The controller monitors the slope of the thickness history.',
      'The constant 5 μm is already present at startup. Differentiate the changing terms and set the result to the trigger value.',
      `The growth rate is ${a} − ${k}t in μm/s. Solving ${a} − ${k}t = ${target} gives ${fmt(t)} s. The film is still growing when the controller acts.`,
      {label:'Trigger time',min:0,assumptions:'Time in seconds from startup. The fit describes the unchanged deposition settings until the trigger is reached.'})
  }),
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
    const d=b?pick(3,3.5,4.5):pick(2,2.5,4), k=b?8:6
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
  mixed:twoApplications(({b})=>one(
    `A ${b?'0.01 mm':'0.05 mm'} encoder jitters by one count. Halving the time between samples makes the velocity estimate noisier. Which effect explains that?`,
    'A similar position error is divided by a shorter time.',
    [['The shorter interval necessarily doubles true acceleration.','Changing the sampling schedule does not command the motor.','causality'],
     ['A derivative ignores measurement noise.','Subtract two nearly equal readings that each carry a small error.','noise'],
     ['The encoder’s length unit has changed.','The count still represents the same physical distance.','scale']],
    'Imagine the carriage locked while the readout changes by one count.',
    'The apparent speed from one spurious count is count length divided by sample period.',
    'One count over half the sampling interval gives twice the apparent speed. A local fit over several points can reduce this sensitivity at the cost of smoothing quick changes.',
    {purpose:'interpretation'}), ()=>one(
    'A velocity estimate uses one earlier and one later position sample. What is the main risk in widening that interval around a short, sharp speed peak?',
    'The reported peak can be much lower than the true peak.',
    [['The estimate must become negative.','A widening interval can still contain only forward motion. Check the net displacement sign.','sign'],
     ['Every position count error becomes more influential.','The velocity effect of a given position error decreases as the denominator grows.','noise'],
     ['A wider interval guarantees the exact instantaneous value.','The two samples average over the motion between them. Speed may vary within that interval.','mean-instant']],
    'Picture a short sprint surrounded by slow travel.',
    'The secant returns average velocity over its full time window.',
    'Widening the interval includes more of the slow approach and departure. Both can depress the reported peak while also reducing sensitivity to a single noisy count.',
    {purpose:'interpretation'})),
  exam:examRetake(({b})=>one(
    `A brake test needs the instantaneous ${b?'acceleration':'velocity'} at a trigger time. The only available record is a smooth ${b?'velocity':'position'} curve. Which construction targets the requested value?`,
    'Fit the local slope around the trigger.',
    [['Integrate the full preceding trace.','An accumulated area has different units from the requested rate.','operation'],
     ['Join the first and final observations.','That secant averages over the whole run. The trigger may lie in a faster segment.','local-global'],
     ['Read the plotted height at the trigger.','The vertical coordinate reports the original variable. The test asks how fast it changes.','slope']],
    'Read the vertical-axis unit, then divide it by seconds.',
    'The slope of the tangent is the local time derivative.',
    `Find a local tangent to the ${b?'velocity':'position'} record at the trigger. Its slope estimates ${b?'acceleration':'velocity'} at that instant.`,
    {purpose:'model'}), ()=>one(
    'A stage can report position only at 1.9, 2.0 and 2.1 s. It moves smoothly with constant acceleration over the interval. Which estimate gives the exact signed velocity at 2.0 s in that model?',
    'Subtract the two outer positions and divide by 0.2 s.',
    [['Subtract the first position from the center position and divide by 0.1 s.','A backward difference includes only the earlier part. For constant acceleration it represents the midpoint of that earlier interval.','interval'],
     ['Divide the position at 2.0 s by 2.0 s.','A coordinate depends on the chosen datum. Its ratio to elapsed time does not recover the local slope.','origin'],
     ['Take the mean of the three position readings.','This preserves units of length. A velocity estimate needs a position change divided by time.','dimension']],
    'Over this interval the velocity varies linearly with time.',
    'For a linear velocity trace the mean over a symmetric interval equals the midpoint reading.',
    'The displacement between 1.9 and 2.1 s divided by 0.2 s gives the mean velocity there. With constant acceleration that mean equals the instantaneous velocity at 2.0 s.',
    {purpose:'model',assumptions:'Use exact positions and times in the same reference frame. The acceleration is constant and nonzero in this interval.'}))
})


const accumulation=book(calculus+'5-4-integration-formulas-and-the-net-change-theorem','For motion, positive velocity is rightward. Use straight segments between plotted vertices. Time increases to the right on all plots.',{
  diagnostic:twoApplications(({b})=>one(
    `A velocity chart stays at ${b?'−3':'2'} m/s for 4 s. Which physical quantity does the signed rectangle between trace and time axis represent?`,
    'Change in position',
    [['Final position even with an unknown start','A translation of the starting location leaves the velocity record unchanged.','initial-condition'],
     ['Acceleration','The horizontal velocity line has zero slope. Its rectangular area is nonzero.','operation'],
     ['Elapsed time alone','Check the product of the vertical and horizontal axis units.','dimension']],
    'Multiply the height of the rectangle by its width.',
    'Meters per second times seconds gives meters along the track.',
    `The signed product is ${b?'−12':'8'} m of displacement. A final position would also require the starting coordinate.`), ({pick})=>{
    const t=pick(2,3,5)
    return one(
      `A feed motor runs a carriage left at 4 mm/s for ${t} s. The recorded velocity segment is horizontal. What signed area does it contribute under the velocity trace?`,
      `−${4*t} mm`,
      [[`+${4*t} mm`,'That is the distance. The chart places leftward travel below the time axis.','sign'],
       ['0 mm','A horizontal segment has zero slope. Its area can still be nonzero.','slope-area'],
       ['−4 mm','Four millimeters is the distance in a single second. Include the full interval.','duration']],
      'Look at which side of the time axis contains the rectangle.',
      'Use signed velocity as height in mm/s and duration as width in seconds.',
      `The signed area is (−4 mm/s) × ${t} s = −${4*t} mm. It records the change in position over this leg.`)
  }),
  concept:twoApplications(({b})=>one(
    `A velocity log encloses ${b?9:5} m above zero and the same magnitude below zero. The carriage starts at x = 4 m. Where does it finish?`,
    'At x = 4 m',
    [['At x = 0 m','The two areas cancel a change in position. Keep the starting coordinate.','initial-condition'],
     [`At x = ${b?22:14} m`,'Adding area magnitudes measures distance. The return stroke points in the opposite direction.','path'],
     ['There is no way to tell because the detailed shapes are unknown.','The net area is already specified. Different velocity histories can give the same displacement.','local-global']],
    'Keep a running coordinate, adding positive areas and subtracting negative ones.',
    'Final position equals starting position plus signed area.',
    'The positive and negative areas cancel exactly, so the carriage returns to 4 m. The unsigned distance records both strokes.'), ()=>one(
    'A robot moves only to the right. Its speed trace falls steadily to zero at shutdown. What does the accumulated displacement do as it approaches the stop?',
    'It keeps increasing at a diminishing rate.',
    [['It decreases with speed.','The remaining positive velocity continues to add area above the time axis.','rate-state'],
     ['It returns to zero at shutdown.','Stopping ends the accumulation. Earlier travel stays in the displacement record.','initial-condition'],
     ['It increases at a constant rate.','Equal time slices collect less area as the trace falls.','slope']],
    'Look at the area in two consecutive equal time strips.',
    'Both strips add positive area. The later strip is shorter.',
    'Displacement keeps increasing until velocity reaches zero. A decreasing positive velocity makes the rise progressively flatter.')),
  apply:practiceRetake(({pick})=>{
    const v=pick(4,6,8,5), d=pick(3,2,4,5), a=pick(1,2,1,2)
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
  },({b})=>{
    const peak=b?-6:6,reverse=b?10:-8,one=2*peak,two=2.5*reverse
    const change=one+two,length=Math.abs(one)+Math.abs(two)
    return vector(
      'A film scanner moves a strip through two strokes. Between logged samples the velocity changes linearly. Find the signed position change of a mark on the strip and the total distance that mark travels.',
      [['Position change','mm',change],['Distance traveled','mm',length,{min:0}]],[
        [[length,length],'Both strokes add to the travel counter. The position sensor also records the direction of each stroke.','path'],
        [[change,Math.abs(change)],'The travel counter advances during the return stroke. Include the part of the strip that passes the scanner twice.','path']],
      'Split the log where the strip stops between strokes.',
      'Each stroke forms a triangle. Decide when to retain the sign of its area and when to use the magnitude.',
      `The first stroke gives 4 × (${peak}) / 2 = ${one} mm. The second gives 5 × (${reverse}) / 2 = ${two} mm. Their signed sum is ${change} mm. Adding their lengths gives ${length} mm of travel.`,
      {figure:table(['Time (s)','Velocity (mm/s)'],[[0,0],[1,peak],[4,0],[6,reverse],[9,0]],'Velocity samples from the two scanner strokes.')})
  }),
  debug:twoApplications(({b})=>one(
    `A logger integrates changing velocity by multiplying every sample by ${b?'0.10':'0.25'} s, even after several frames were dropped. Why can the position drift?`,
    'The rule assigns equal widths to unequal time intervals.',
    [['The area method works only at constant velocity.','Curved velocity traces also accumulate position. Each short slice needs an appropriate height and width.','integration'],
     ['The first reading must always be zero.','A moving start is allowed. Dropped frames change elapsed duration independently.','initial-condition'],
     ['Negative samples should all be positive.','That would accumulate distance and erase return motion.','path']],
    'Draw vertical boundaries at the actual time stamps.',
    'Use each measured Δt with its neighboring velocity readings. If the trace is linear between them, use their mean.',
    'A long gap spans more time than a short frame interval. Rebuild the intervals from the timestamps and state how the missing motion is approximated.',
    {purpose:'interpretation',assumptions:'The time stamps are accurate. Behavior between retained samples is not known exactly.'}), ({pick})=>{
    const out=pick(12,15,20), back=pick(4,6,8)
    return calc(
      `A velocity trace encloses ${out} m above the axis and ${back} m below. The logger adds both magnitudes as displacement. Give the corrected signed displacement.`,
      'm',out-back,[
        [out+back,'Adding the area magnitudes measures total distance. Return travel subtracts from the net advance.','path'],
        [back-out,'The larger area lies above the axis. Check which region contributes positively.','sign']],
      'Label each region by the direction of travel.',
      'Subtract the magnitude below the axis from the area above it.',
      `Forward travel contributes +${out} m. Return travel contributes −${back} m. The result is +${out-back} m, while the path length is ${out+back} m.`,
      {purpose:'interpretation',label:'Displacement'})
  }),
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
  transfer:twoApplications(({pick})=>{
    const peak=pick(12,20,16), initial=pick(55,80,75), t=pick(4,6,8)
    return calc(
      `A reservoir starts with ${initial} L. Over ${t} min the flow rate through its only outlet rises linearly from zero to ${peak} L/min. What volume is left when the valve snaps shut?`,
      'L',initial-peak*t/2,[
        [peak*t/2,'That is the volume leaving during the ramp. Check the level remaining in the tank.','boundary'],
        [initial+peak*t/2,'The valve drains the tank. Follow the arrow across the reservoir boundary.','sign']],
      'A flow meter reads liters per minute. Set time along the bottom of a sketch of the discharge.',
      'The mean discharge is half the peak for this straight ramp. Subtract mean flow times duration.',
      `The outlet removes ${peak/2} × ${t} = ${peak*t/2} L. The level corresponds to ${initial-peak*t/2} L remaining.`,
      {label:'Volume left',min:0,assumptions:'One outlet, no inlet and no other storage or leakage.'})
  }, ({pick})=>{
    const idle=pick(20,35,12), top=pick(100,80,60), t=pick(6,8,10), energy=t*(top+idle)/2
    return calc(
      `A battery meter records the power drawn by an actuator during a single stroke lasting ${t} s. How much energy leaves the battery during the stroke?`,
      'J',energy,[
        [t*(top-idle)/2,'The meter starts above zero. Include the power under the whole sloping segment.','baseline'],
        [top*t,'The actuator reaches the higher reading only at the end. Estimate the mean draw.','integration'],
        [(top+idle)/2,'This is the mean power. Account for how long the battery supplies it.','work-power']],
      'Treat each second as another contribution to the total energy.',
      'For a linear rise the mean power lies halfway between the two readings. Each watt sustained for one second supplies one joule.',
      `Mean power is (${idle} + ${top})/2 = ${(idle+top)/2} W. Multiplying by ${t} s gives ${energy} J. This lies between the energies for constant draw at the two endpoint readings.`,
      {label:'Energy drawn',min:0,figure:plot('Stroke time (s)','Battery power (W)',[[0,idle],[t,top]],'Power rises along a straight segment.'),assumptions:'The meter measures the full draw at the battery terminals. A watt is a joule per second.'})
  }),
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
  mixed:twoApplications(({b})=>order(
    `A ${b?'drive':'camera'} log contains irregular samples of signed velocity. Arrange these steps for finding the final position using a straight-line fit between samples.`,
    ['Sort the time-stamped samples.','Form adjacent intervals and their durations.','Multiply each interval’s mean endpoint velocity by its duration.','Sum the signed areas and add the initial position.'],
    'The signed sum can only be calculated after each interval’s contribution is available.',
    'Work from the raw time stamps toward one coordinate.',
    'Every trapezoid uses two adjacent heights and the interval between them.',
    'Sorting defines neighbors. Their time gaps set the widths. Mean endpoint velocity times width gives each signed area, which adds to the starting position.'), ()=>order(
    'A straight velocity segment crosses zero. Arrange the steps for computing distance traveled from its two endpoint readings.',
    ['Locate the zero crossing by interpolation.','Split the interval at that crossing.','Compute the signed area of each resulting triangle.','Add the two area magnitudes.'],
    'The crossing must be located before it can divide the interval into signed regions.',
    'The wrong order can cancel two parts of the route.',
    'Calculate the separate areas before taking their magnitudes.',
    'At the zero crossing the direction changes. Splitting there produces one triangle per direction. Their absolute areas add to the distance, while their signed sum gives displacement.')),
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
  diagnostic:twoApplications(({b})=>one(
    `A camera must travel ${b?3:4} m without exceeding 2 m/s. The editor wants the shortest possible move. What is the objective?`,
    'Minimize elapsed time.',
    [['Minimize the distance traveled.','The marks fix the required travel. The editor wants to reduce the time between them.','objective'],
     ['Make peak speed equal to 2 m/s in every run.','The speed limit rejects faster moves. It does not rank every slower move.','constraint'],
     ['Minimize peak speed without regard to duration.','A very slow crawl would win that contest and miss the brief.','objective']],
    'Identify which quantity makes one acceptable take preferable to another.',
    'The position and speed rules decide whether a take is allowed. The editor compares take lengths.',
    'The objective is the elapsed time. The distance requirement and speed limit describe the feasible moves.',
    {purpose:'model'}), ()=>one(
    'A positioning stage must finish in at most 3 s. Among commands that arrive on time, the designer wants the smallest peak motor current. What is the role of the 3 s requirement?',
    'An upper bound on the allowed time.',
    [['A target that all commands must hit exactly.','Finishing earlier also meets an upper limit.','bound'],
     ['The quantity to make as small as possible.','A faster command can draw more peak current. Check which quantity the designer wants to minimize.','objective'],
     ['A lower bound on the allowed time.','A lower bound would forbid finishing early and allow finishing late.','inequality']],
    'Decide which commands a technician must discard immediately.',
    'A feasible command must satisfy t ≤ 3 s. Rank the survivors by their peak current.',
    'Three seconds limits the acceptable set. A 2 s command and a 3 s command both qualify, and the lower peak current wins.',
    {purpose:'model'})),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const size=pick(30,33,45,42), h=size/6
    return calc(
      `A packer cuts identical squares from the four corners of a square sheet ${size} cm on a side, then folds up the edges into an open box. Which corner cut size gives the greatest internal volume?`,
      'cm',h,[
        [size/4,'That choice maximizes one side area. Volume includes a second base dimension that also shrinks.','objective'],
        [size/2,'The remaining base has zero width. Evaluate the volume before choosing this stationary point.','endpoint'],
        [size/3,'An increase of 1 cm in height takes 2 cm from each base dimension. Count the cuts at both ends.','geometry']],
      'Let the cut size be x. Sketch the square bottom remaining between opposite cuts.',
      `V = x(${size} − 2x)². Its derivative factors as (${size} − 2x)(${size} − 6x). Include the limiting flat shapes when comparing candidates.`,
      `At 0 and ${size/2} cm the volume vanishes. The interior stationary point x = ${h} cm leaves a base ${size-2*h} cm on a side and gives ${h*(size-2*h)**2} cm³. The derivative changes from positive to negative there.`,
      {label:'Corner cut size',min:0,max:size/2,assumptions:'Negligible sheet thickness and fold radii. Cut size is the side of each removed square. The edges fold to 90°.'})
  }),
  test1:({b,pick})=>{
    const v=pick(3,4.5,5), a=b?2:1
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
    const best=b?pick(11,12,13):pick(9,10,8)
    return one(
      b?`The controller caps a move at 15 J and 3 m/s. Trials lasting ${best-1} and ${best} s both peaked at 3 m/s and used 18 and 15 J respectively. At a peak of 2 m/s, the ${best+1} s trial used 12 J and the ${best+2} s trial used 11 J. Choose the shortest feasible trial.`:
        'The move must use at most 12 J and keep peak speed at or below 2 m/s. Select the shortest feasible row.',
      `${best} s`,
      [[`${best-1} s`,'The shortest trial violates one limit. Check its peak speed and energy separately.','constraint'],
       [`${best+1} s`,'This trial passes both limits. Compare it with the next shorter candidate.','objective'],
       [`${best+2} s`,'The least energy belongs to a longer trial. Rank by duration after filtering.','objective']],
      'Cross out any time that violates either bound.',
      'A value equal to a stated maximum still passes.',
      `The ${best-1} s option exceeds the ${b?'energy':'speed'} cap. The ${best} s trial sits on both limits and is faster than either remaining feasible choice.`,
      {purpose:'interpretation',...(!b?{figure:table(['Time (s)','Peak (m/s)','Energy (J)'],[[best-1,2.5,11],[best,2,12],[best+1,1.8,10],[best+2,1.6,9]],'Measured settings for the same move.')}:{})})
  },
  mixed:twoApplications(({b,pick})=>pick(false,false,true,false,true)?b?order(
    'A drive accepts whole tick counts. Its firmware checks travel and speed in ticks and exports a list of passing commands. Only the exported rows include a calibrated tick period. The energy model takes durations in seconds. Order the work to find the least-energy command.',
    ['Read the available tick counts.','Run the travel and speed checks in ticks.','Export the rows that meet both limits.','Convert each exported count to seconds with its calibrated tick period.','Rank the remaining commands by energy.'],
    'The calibration comes with the passing rows. The firmware can check the raw counts before you know their duration in seconds.',
    'Which operations work directly on the integer commands?',
    'Find the point at which a tick period first becomes available.',
    'Read the available counts, run the firmware checks and export the feasible commands. Each row now supplies a tick period. Multiply by the count to get a duration in seconds, then compare energy.'):order(
    'A motion controller offers a list of whole tick counts. The trajectory checker accepts durations in seconds and returns travel and peak speed. The energy model accepts only settings that pass both limits. Order the work to find the least-energy command.',
    ['Read the allowed tick counts.','Convert the counts to durations using the tick period.','Run the trajectory checker on those durations.','Remove rows that fail either limit.','Compare the energy of the remaining commands.'],
    'The energy model needs a list of feasible commands. Trace which earlier check creates that list.',
    'Name the input that each operation needs before it can begin.',
    'The controller reports ticks. The checker takes seconds. Which operation connects the two?',
    'Read the allowed counts and multiply each by the tick period. Feed the durations to the checker, remove settings that violate travel or speed, then compare the remaining energy costs.'):order(
    `A controller can only realize a finite set of ${b?'sample intervals':'ramp durations'}. Put the selection procedure in order to find the lowest-energy setting that satisfies both travel and speed rules.`,
    ['List the settings the controller can produce.','Evaluate speed and travel for each listed setting.','Discard rows that violate a limit.','Rank surviving rows by energy.'],
    'Comparing energy before checking travel and speed can favor an unusable command.',
    'Begin with settings the controller can represent.',
    'Feasibility uses speed and travel. The energy objective ranks the survivors.',
    'List the realizable settings, calculate the constraints, exclude the violations and compare energy among the remaining settings.'), ()=>one(
    'A machine has several settings with the same minimum energy. All meet the travel and speed rules. Production adds a second priority of lowest cycle time among energy minimizers. Which selection respects both priorities?',
    'Choose the fastest of the tied minimum-energy settings.',
    [['Pick the fastest feasible setting in the whole list.','A faster row may use more energy and lose the first comparison.','objective'],
     ['Add energy in joules to cycle time in seconds.','The numerical sum changes if either unit changes. The stated policy gives priority to energy.','dimension'],
     ['Keep the first feasible row.','Feasibility alone says nothing about either objective.','constraint']],
    'Use the first priority to narrow the candidate list.',
    'Only rows tied on the first objective advance to the second comparison.',
    'First keep the feasible rows with minimum energy. Within that set, choose the shortest cycle. This preserves the energy result while resolving the tie.',
    {purpose:'model'})),
  exam:examRetake(({b})=>one(
    `A faster command cuts travel time by ${b?10:15}% while raising energy use by ${b?20:25}%. Both commands satisfy every hard constraint. Without an objective or preference, which is the better design?`,
    'Neither can be ranked above the other from these facts alone.',
    [['The faster command must win.','A battery-powered rig may place more value on energy than on a shorter take.','objective'],
     ['The lower-energy command must win.','A fixed shooting window could justify a higher energy cost for a faster move.','objective'],
     ['Compare the two percentage changes and choose the larger.','A percent of energy and a percent of time need a common valuation before they can be combined.','dimension']],
    'Separate the hard limits from the ranking of feasible alternatives.',
    'One setting saves time and the other saves energy. Each gives up something the other preserves.',
    'One command improves time at an energy cost. A decision requires a priority, a budget or a value for the tradeoff. Both remain viable on the stated evidence.'), ()=>one(
    'A replacement move takes 8% less time and draws 5% less energy. Both moves meet every limit. Time and energy are the only objectives, and lower values of each are preferred. Which decision follows without assigning numerical weights?',
    'Prefer the replacement on both objectives.',
    [['Keep the original until the percentages match.','The two improvements can have different sizes. Both point in the same direction.','objective'],
     ['Seek a tradeoff between lower time and higher energy.','Check the sign of the energy change. The replacement saves energy too.','sign'],
     ['Add the percentages and claim a 13% cost reduction.','The measures have separate reference values. A total cost would require their financial weights.','dimension']],
    'Mark the preferred direction for each measure before considering its size.',
    'Both moves qualify, so compare their times and energies directly.',
    'The replacement improves both criteria. Any positive weight on each would favor it, although the size of a combined benefit still depends on the weights.'))
})

export default withChecks({'02-01':rate,'02-02':derivative,'02-03':accumulation,'02-04':optimum} satisfies Chapter,checks,variations,reviews,followups)
