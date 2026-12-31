import { dollyPlate } from './calculus-plate'
import { cap, control, eq, fmt, rig, metric, plot, level, pointSeries, preset, select, series, source } from './factory'
import { finite, positive, range, transitionGap } from './physics'
import type { Point, Values } from './types'

const calculus='https://openstax.org/books/calculus-volume-1/pages/'
const rates=source('OpenStax Calculus I §3.4, rates of change',calculus+'3-4-derivatives-as-rates-of-change')
const integrals=source('OpenStax Calculus I §5.4, net change',calculus+'5-4-integration-formulas-and-the-net-change-theorem')
const optimizer=source('OpenStax Calculus I §4.7, constrained optimization',calculus+'4-7-applied-optimization-problems')
const path=[control('v1','Velocity at ¼ time','m/s',-1.5,1.5,.01),control('v2','Velocity at ½ time','m/s',-1.5,1.5,.01),control('v3','Velocity at ¾ time','m/s',-1.5,1.5,.01),control('duration','Move time','s',2,8,.1)]
const trace={duration:4,v1:.8,v2:.8,v3:.4}
const back={v1:.8,v2:0,v3:-.8}
const boundaries='The carriage starts and stops at rest. The controller joins three velocity commands with straight lines at quarter intervals. Position follows by integration with no tracking error.'
const convention='Positive velocity carries the lens to the right. Time runs forward in seconds. The velocity markers set signed rates in m/s.'
const notReal='Real drives round the abrupt changes of acceleration. Those short ramps can change the final position and excite vibration.'

/** Exact signed trapezoids on a continuous piecewise-linear velocity trace.
 * Split at an interior zero before integrating speed. Endpoints use the
 * derivative from inside the command, interior knots expose both slopes.
 */
export function cameraPath(v:Values) {
  const T=positive(v.duration),h=T/4
  const knots=[0,finite(v.v1),finite(v.v2),finite(v.v3),0]
  const slopes=knots.slice(1).map((z,i)=>(z-knots[i])/h)
  const at=(seconds:number)=>{
    range(seconds,0,T)
    const index=Math.round(seconds/h)
    const joint=Math.abs(seconds-index*h)<1e-12*h
    const i=Math.min(3,joint?index:Math.floor(seconds/h))
    const velocity=joint?knots[index]:knots[i]+slopes[i]*(seconds-i*h)
    const aRight=slopes[i],aLeft=joint&&index>0&&index<4?slopes[index-1]:aRight
    let x=0,distance=0
    for(let j=0;j<=i;j++){
      const span=j===i?Math.max(0,seconds-i*h):h
      const u=knots[j],z=j===i?velocity:knots[j+1]
      const delta=span*(u+z)/2
      x+=delta
      distance+=u*z<0?span*(u*u+z*z)/(2*(Math.abs(u)+Math.abs(z))):Math.abs(delta)
    }
    return {x,distance,velocity,aLeft,aRight}
  }
  const peak=Math.max(...knots.map(Math.abs))
  const acceleration=Math.max(...slopes.map(Math.abs))
  return {T,h,knots,slopes,at,peak,acceleration,end:at(T)}
}

/** Exact capacity for this four-interval controller, with symmetric bounds. */
export function reach(duration:number,limit:number,accel:number) {
  const h=positive(duration)/4,a=positive(accel)
  const outer=Math.min(positive(limit),h*a),middle=Math.min(limit,2*h*a)
  return {outer,middle,maximum:h*(2*outer+middle)}
}

function plots(q:ReturnType<typeof cameraPath>,time:number,offset=0,limits?:Values){
  const velocity:Point[]=q.knots.map((y,i)=>[q.h*i,y])
  const acceleration:Point[]=q.slopes.flatMap((a,i):Point[]=>[[q.h*i,a],[q.h*(i+1),a]])
  const bands=(v:number)=>[1,-1].map(s=>level(s>0?'Upper limit':'Lower limit',s*v))
  return [
    plot('Position of the lens','Time','s','Position','m',[series('Position',0,q.T,z=>q.at(z).x+offset,80),...(limits?[level('Stop mark',2)]:[])],time),
    plot('Velocity command','Time','s','Velocity','m/s',[pointSeries('Drive',velocity),...(limits?bands(limits.limit):[])],time),
    plot('Acceleration between commands','Time','s','Acceleration','m/s²',[pointSeries('Ramp slope',acceleration),...(limits?bands(limits.accel):[])],time)
  ]
}

// The moving pointer and the numerical measurements use the same observation window.
function windowFrame(v:Values,t:number){
  const q=cameraPath(v)
  const [l,r]=[[0,4],[0,1],[1,3],[3,4]][v.window]
  const a=l*q.h,b=r*q.h,time=a+(b-a)*t
  const start=q.at(a),end=q.at(b),now=q.at(time)
  const avg=(end.x-start.x)/(b-a),speed=(end.distance-start.distance)/(b-a)
  return {kind:'marks' as const,q,time,a,b,start,end,now,avg,speed,origin:v.origin}
}
function shutterFrame(v:Values,t:number){
  const q=cameraPath(v),h=v.interval/1000,time=q.T*(.1+(v.shutter/100-.1)*t)
  const lo=Math.max(0,time-h),hi=Math.min(q.T,time+h)
  const z=q.at(time),before=q.at(lo),after=q.at(hi)
  const left=(z.x-before.x)/h,right=(after.x-z.x)/h,corner=Math.abs(z.aLeft-z.aRight)>1e-9
  return {kind:'shutter' as const,q,time,lo,hi,h,z,before,after,left,right,corner}
}
function areaFrame(v:Values,t:number){
  const q=cameraPath(v),time=q.T*t,z=q.at(time)
  const forward=(z.distance+z.x)/2,reverse=(z.distance-z.x)/2
  return {kind:'area' as const,q,time,z,forward,reverse}
}
function commandFrame(v:Values,t:number){
  const check=moveCheck(v)
  return {kind:'command' as const,...check,time:t*check.q.T,limit:v.limit,accel:v.accel}
}
export type DollyFrame=ReturnType<typeof windowFrame|typeof shutterFrame|typeof areaFrame|typeof commandFrame>

const average=rig({
  id:'02-01',assembly:true,
  paint:(p,v,t,{baseline})=>dollyPlate(p,windowFrame(v,t),baseline?windowFrame(baseline,t):undefined),
  title:'Two marks on a dolly track',
  question:'The operator resets the tape to start at 3 m. Does the carriage need a faster motor?',
  instruction:'Move the starting mark from 0 to 3 m. Compare both endpoint readings and the average velocity before and after the shift.',
  controls:[control('origin','Starting mark','m',-5,5,.1),select('window','Measure over','Whole move','First quarter','Middle half','Last quarter'),...path],
  defaults:{...trace,origin:0,window:0},
  presets:[preset('Shift the tape',{origin:3}),preset('Middle half',{window:2}),preset('Back to the start',back)],
  assumptions:boundaries+' The reading window is fixed while the time cursor travels between its endpoints.',
  sign:convention,limit:'A single interval can hide a stop or a reversal. Use the local trace to size the drive.',
  formula:eq`\bar v=\frac{x(t_2)-x(t_1)}{t_2-t_1}`,
  symbols:'The marks x are in meters, t₂ is later than t₁ in seconds and the signed average velocity is in m/s.',
  derive:'Draw the straight line between the two positions on a position–time graph. Its rise is the change in the tape reading. Its run is the elapsed time. Sliding the tape adds the same offset at both ends.',
  counterexample:'A carriage returns to the first mark at the end of a take. The line joining its endpoint positions has zero slope even if the lens moved throughout most of the take.',
  sources:[rates],
  solve:(v,t)=>{
    const {q,a,b,time,start,end,now,avg,speed}=windowFrame(v,t)
    const charts=plots(q,time,v.origin)
    charts[0].series.push(pointSeries('Endpoint line',[[a,start.x+v.origin],[b,end.x+v.origin]],['Start of window','End of window']))
    charts[0].comparison={by:'trace',note:'The position trace covers the whole move. Select the two ends of the measurement window separately.'}
    return {
      metrics:[metric('average','Average velocity','m/s',avg,4),metric('speed','Average speed','m/s',speed,4),metric('first','First mark','m',start.x+v.origin,4),metric('last','Last mark','m',end.x+v.origin,4),metric('width','Elapsed interval','s',b-a,3),metric('current','Current mark','m',now.x+v.origin,4)],
      plots:charts,
      description:`At ${fmt(a,3)} s the lens is at ${fmt(v.origin+start.x,4)} m. At ${fmt(b,3)} s it is at ${fmt(v.origin+end.x,4)} m. The signed average over that interval is ${fmt(avg,4)} m/s.`,
      feedback:speed>Math.abs(avg)+1e-9?'The lens reverses in this interval. A straight line between the marks misses part of its travel.':v.origin?'Subtract the two marks. The offset disappears, so this rate survives a change of tape zero.':'Try moving the tape zero while leaving the velocity commands alone. Watch which readings shift.'
    }
  }
})

const derivative=rig({
  id:'02-02',assembly:true,
  paint:(p,v,t,{baseline})=>dollyPlate(p,shutterFrame(v,t),baseline?shutterFrame(baseline,t):undefined),
  title:'How fast at the shutter click?',
  question:'Two frames span a change of acceleration. Which velocity should the shutter record at the join?',
  instruction:'Set the shutter to 25% of the move, then to 30%. Compare the earlier and later slope estimates with local velocity at each instant.',
  controls:[control('shutter','Shutter time','% of move',10,90,1),control('interval','Time to each frame','ms',1,200,1),...path],
  defaults:{...trace,shutter:25,interval:200},
  presets:[preset('One millisecond',{interval:1}),preset('Inside a ramp',{shutter:62}),preset('Reverse at halfway',{...back,shutter:50})],
  assumptions:boundaries+' The shutter sits at least 0.2 s from either end. Playback advances the shutter from 10% to the selected time.',
  sign:convention+' The left and right estimates each use a positive interval, from the earlier frame to the later one.',
  limit:'A discontinuity in position would make the slope undefined. With measured frames, dividing a tiny position error by a tiny interval can magnify noise.',
  formula:eq`v(t)=\lim_{h\to0}\frac{x(t+h)-x(t)}h,\quad a=\frac{dv}{dt}`,
  symbols:'Position x in m, time t and signed offset h in s, velocity v in m/s and acceleration a in m/s². Convert the positive frame spacing from milliseconds.',
  derive:'The slope up to the shutter uses the earlier frame. The slope away from it uses the later one. As the frame spacing shrinks, both approach the shared velocity. A corner in velocity still leaves two acceleration limits.',
  counterexample:'Replace a ramp by an instantaneous speed jump. The adjoining position curves then have different slopes at the join, so one derivative cannot describe both sides.',
  sources:[rates],
  solve:(v,t)=>{
    const {q,time,lo,hi,z,before,after,left,right,corner}=shutterFrame(v,t)
    const charts=plots(q,time)
    charts[0].series.push(pointSeries('Two frame slopes',[[lo,before.x],[time,z.x],[hi,after.x]],['Earlier frame','Shutter','Later frame']))
    charts[0].comparison={by:'trace',note:'The three frame times follow the shutter. The position trace samples the entire move at regular intervals.'}
    return {
      metrics:[metric('local','Local velocity','m/s',z.velocity,5),metric('before','Earlier slope','m/s',left,5),metric('after','Later slope','m/s',right,5),metric('aLeft','Acceleration before','m/s²',z.aLeft,4),metric('aRight','Acceleration after','m/s²',z.aRight,4),metric('time','Shutter time','s',time,4)],
      plots:charts,
      description:`At ${fmt(time,4)} s the lens velocity is ${fmt(z.velocity,5)} m/s. Frames ${fmt(v.interval)} ms away give ${fmt(left,5)} and ${fmt(right,5)} m/s.`,
      feedback:corner?'The velocity is continuous here. Its incoming and outgoing slopes differ, so acceleration has no single value at this instant.':Math.abs(left-right)<1e-9?'The two position slopes already agree. Move the shutter onto the first change of ramp to test what each slope measures.':'Try a smaller frame spacing. The two estimates approach the velocity programmed at the shutter time.',
      warning:corner?'This command changes acceleration abruptly. Read both one-sided values at the corner.':undefined
    }
  }
})

const accumulation=rig({
  id:'02-03',assembly:true,
  paint:(p,v,t,{baseline})=>dollyPlate(p,areaFrame(v,t),baseline?areaFrame(baseline,t):undefined),
  title:'The area below zero',
  question:'The carriage crosses the same mark twice. Which area tells you where it stops?',
  instruction:'Reverse the first velocity marker from +0.80 to −0.80 m/s. Compare displacement with distance. How much of the trip now runs left?',
  controls:path,defaults:{...trace,v3:-.4},
  presets:[preset('Forward only',trace),preset('Equal lobes',back),preset('Two reversals',{v1:1,v2:-1,v3:1})],
  assumptions:boundaries+' The tape starts at zero. Area is integrated exactly, including any zero crossing between marks.',
  sign:convention+' Area below the axis subtracts from displacement and contributes positively to distance.',
  limit:'Between widely spaced measured samples a drive could reverse and return. Straight segments are exact here because they are the command itself.',
  formula:eq`\Delta x=\int_0^t v(s)\,ds,\quad D=\int_0^t |v(s)|\,ds`,
  symbols:'v is velocity in m/s. s is a running time in seconds, t the current time. Signed change Δx and total rolling distance D are in m.',
  derive:'Each straight velocity segment encloses a trapezoid with signed area equal to its width times its two end velocities averaged. Split a crossing at zero before adding the magnitudes for rolling distance.',
  counterexample:'A line from +1 to −1 m/s over one second encloses two triangles. Their signed areas cancel. The wheels still roll 0.50 m.',
  sources:[integrals],
  solve:(v,t)=>{
    const {q,time,z,forward,reverse}=areaFrame(v,t)
    const charts=plots(q,time)
    charts[0].series.push(series('Distance rolled',0,q.T,x=>q.at(x).distance,80))
    return {
      metrics:[metric('displacement','Displacement','m',z.x,4),metric('distance','Distance','m',z.distance,4),metric('positive','Rightward travel','m',forward,4),metric('negative','Leftward travel','m',reverse,4),metric('time','Elapsed','s',time,3)],
      plots:[charts[1],charts[0]],
      description:`After ${fmt(time,3)} s the wheel has rolled ${fmt(z.distance,4)} m. The camera is at ${fmt(z.x,4)} m from the zero mark on the signed tape.`,
      feedback:!z.distance?'No travel has accumulated. A negative velocity will decrease the tape reading while increasing distance.':
        reverse>1e-10&&forward>1e-10?`Leftward motion adds ${fmt(reverse,4)} m to wheel travel and subtracts the same amount from displacement.`:
        reverse>1e-10?'The motion so far is leftward. Distance is positive while the signed tape reading falls.':
        q.end.distance>q.end.x+1e-10?'The readings agree so far. Continue until the first leftward motion and watch them separate.':
        'The two readings agree while the camera moves only to the right. Give the final command a negative sign.'
    }
  }
})

// A speed correction can add or remove signed area. Compare the stop after
// bounding the marker magnitudes, without assuming the new ramps are feasible.
function speedFeedback(q:ReturnType<typeof cameraPath>,limit:number) {
  const stop=q.h*q.knots.reduce((area,x)=>area+cap(x,-limit,limit),0)
  const next=transitionGap(Math.abs(stop-2),.01,2)<=0?'That fits the stop band.':
    stop<2?'Add signed area to get closer to 2 m.':'Remove signed area to get closer to 2 m.'
  const margin=fmt(q.peak,4)===fmt(limit,4)?`The unrounded peak exceeds the limit by ${(q.peak-limit).toPrecision(3)} m/s. `:''
  return `${margin}Cap only the faster markers at ${fmt(limit,4)} m/s, keeping each sign. The stop would be at ${fmt(stop,4)} m. ${next} Check each ramp for acceleration too.`
}

export function moveCheck(v:Values) {
  const q=cameraPath(v)
  const capacity=reach(q.T,v.limit,v.accel).maximum
  const error=q.end.x-2
  // The marker and its limit can arrive through different unit conversions.
  // Ignore only arithmetic roundoff, independently of the rounded readout.
  const overSpeed=transitionGap(q.peak,v.limit)>0,overRamp=transitionGap(q.acceleration,v.accel)>0
  const pass=transitionGap(Math.abs(error),.01,2)<=0&&!overSpeed&&!overRamp
  const reason=transitionGap(capacity,1.99)<0?`The greatest possible travel is ${fmt(capacity,4)} m. Increase the move time or relax a bound.`:
    overSpeed?speedFeedback(q,v.limit):
    overRamp?`A ramp exceeds the ${fmt(v.accel,4)} m/s² limit. Spread that change across more time or make the adjacent velocities closer.`:
    !pass?`The stop lies outside the ±10 mm band, ${error<0?'short of':'beyond'} the mark. ${error<0?'Add':'Remove'} signed area under the velocity trace.`:
    `The stop is at ${fmt(q.end.x,4)} m. Both speed and acceleration stay inside the drive limits.`
  return {q,capacity,error,pass,reason}
}
const optimum=rig({
  id:'02-04',assembly:true,
  paint:(p,v,t,{baseline})=>dollyPlate(p,commandFrame(v,t),baseline?commandFrame(baseline,t):undefined),
  title:'A move the motor can follow',
  question:'Can the lens travel 2 m in four seconds and still respect a 0.70 m/s speed limit?',
  instruction:'Lower the first marker from 0.80 to 0.65 m/s. Read peak speed and the new stopping error. Open all controls to adjust the remaining markers.',
  controls:[...path,control('limit','Speed limit','m/s',.2,1.5,.05),control('accel','Acceleration limit','m/s²',.2,2,.05)],
  defaults:{...trace,limit:.7,accel:.7},
  presets:[preset('At the speed ceiling',{v1:.7,v2:.7,v3:.7}),preset('Too little time',{duration:3}),preset('Shorter take',{duration:3.6,limit:.85,accel:.85})],
  assumptions:boundaries+' Limits apply at all times including both acceleration limits at a join. The endpoint tolerance is ±0.010 m.',
  sign:convention+' A positive final error means the carriage passed the mark.',
  limit:'The controller constrains speed and acceleration. A drive with a jerk limit also needs time to change acceleration, reducing the available area.',
  formula:eq`h=\frac{T}{4},\quad x(T)=h\sum_{i=1}^3 v_i,\quad |v_i-v_{i-1}|\le a_{\max}h`,
  symbols:'Four steps last h seconds each. T is total time in s. v₀ and v₄ are zero. All velocities in m/s have magnitude at most the speed cap. The acceleration cap is in m/s².',
  derive:'Each inner marker contributes half its height to two neighboring trapezoids. To travel farthest, raise each marker as high as both limits allow. The outer pair can rise only one acceleration step from rest. The center can rise two. Joining those three upper bounds gives a feasible maximizing trace.',
  counterexample:'An average of 0.50 m/s would cover 2 m in 4 s. A triangle with that area needs a 1 m/s peak, well above a 0.70 m/s cap.',
  sources:[optimizer,integrals],
  solve:(v,t)=>{
    const {q,capacity,error,reason,time}=commandFrame(v,t)
    const charts=plots(q,time,0,v)
    return {
      metrics:[metric('stop','Final position','m',q.end.x,4),metric('peak','Peak speed','m/s',q.peak,4),metric('acceleration','Peak acceleration','m/s²',q.acceleration,4),metric('error','Final error','mm',1000*error,2),metric('capacity','Farthest stop','m',capacity,4),metric('current','Current position','m',q.at(time).x,4)],
      plots:[charts[1],charts[0],charts[2]],
      description:`This move ends at ${fmt(q.end.x,4)} m. It asks for ${fmt(q.peak,4)} m/s peak speed and ${fmt(q.acceleration,4)} m/s² peak acceleration. These limits allow up to ${fmt(capacity,4)} m from rest to rest.`,
      feedback:reason,
      warning:transitionGap(capacity,1.99)<0?'No four-interval trace can reach the acceptable band under these settings.':undefined
    }
  },
  challenge:{
    title:'Hold the end frame',
    brief:'Travel 2.000 m within 10 mm in 4.0 s. Keep the speed and acceleration limits at 0.70 m/s and 0.70 m/s². Only change the three velocity markers.',
    twist:'The take now lasts 3.6 s. Set both limit controls to 0.85 in their respective units. Keep the 2.000 m stop within 10 mm.',
    answer:{v1:.65,v2:.7,v3:.65},
    alternate:{duration:3.6,limit:.85,accel:.85,v1:.71,v2:.8,v3:.71},
    review:'I set 0.65, 0.70 and 0.65 m/s. Each marker contributes one second times its velocity, giving 2 m. The largest ramp is 0.65 m/s². For the shorter take, 0.71, 0.80 and 0.71 m/s give 1.998 m. A real motor rounds the joins. I would compare its encoder trace with the requested area.',
    tradeoff:'Keep the other markers fixed and lower the first to 0.64 m/s. The move ends exactly 10 mm short, leaving no margin for undershoot. On the shorter take, raising the first marker to 0.72 m/s sends the lens 7 mm past the mark.',
    check:(v,twist)=>{
      const limit=twist?.85:.7
      if(transitionGap(v.duration,twist?3.6:4)!==0||transitionGap(v.accel,limit)!==0||transitionGap(v.limit,limit)!==0)
        return {pass:false,reason:twist?'Use “Shorter take” to restore the 3.6 s setup.':'Set 4.0 s and restore both limits to 0.70.'}
      const {pass,reason}=moveCheck(v)
      return {pass,reason}
    }
  }
})
export default [average,derivative,accumulation,optimum]
