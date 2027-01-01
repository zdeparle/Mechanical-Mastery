import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '02-02-apply':({b})=>{
    const x=b?17:-11,v=b?-60:80,delay=b?75:45
    const change=v*delay/1000
    return calc(
      `A print head crosses a trigger at x = ${x} mm with instantaneous velocity ${v} mm/s. A nozzle fires ${delay} ms later. Using the tangent to the position curve at the trigger, estimate the firing coordinate.`,
      'mm',x+change,[
        [change,'That is the change in position during the delay. The coordinate includes the trigger position as well.','initial-condition'],
        [x+v*delay,'The same numeric delay would be much longer in seconds. Match the time unit to the velocity before multiplying.','time-base']],
      'A tangent through the trigger has the measured coordinate and the local slope.',
      'Convert the delay to seconds. Multiply it by the signed velocity, then add the trigger coordinate.',
      `The delay is ${delay/1000} s, giving an estimated change of ${fmt(change)} mm. The coordinate is ${x} + (${fmt(change)}) = ${fmt(x+change)} mm. Any change of speed after the trigger lies outside this local estimate.`,
      {label:'Firing position'})
  },
  '02-04-exit':({b})=>{
    const rise=b?2:1.6,steady=b?7:8,fall=b?4:2.4,cap=b?.85:1.35
    const ramps=rise+fall,effective=steady+ramps/2
    return calc(
      `A moving walkway starts at rest. Its belt speed rises linearly for ${rise} s, holds steady for ${steady} s and falls linearly to zero in ${fall} s. The peak cannot exceed ${cap} m/s. What is the greatest distance a standing passenger can travel in this run?`,
      'm',effective*cap,[
        [(steady+ramps)*cap,'Only the middle interval runs at the peak speed throughout. Check the area under each ramp.','integration'],
        [steady*cap,'The passenger moves during both speed changes. Include the two end portions of the speed record.','integration']],
      'The speed record has a rectangle and two triangles with a shared height.',
      'The area increases with peak speed. Each ramp contributes half its duration multiplied by that peak.',
      `Use the full ${cap} m/s speed allowance. The belt carries the passenger ${fmt(cap*rise/2)} m while accelerating, ${fmt(steady*cap)} m at steady speed and ${fmt(cap*fall/2)} m while slowing. Their sum is ${fmt(effective*cap)} m.`,
      {label:'Maximum distance',min:0,assumptions:'The passenger stays in one place on the belt without slipping. There is enough walkway length. Hold all three interval durations fixed.'})
  },
} satisfies Checks

export const followups:Checks={
  '02-02-exit':({b})=>{
    const start=b?14:9, elapsed=b?2:5, gain=b?1.5:.65
    const slope=-start+gain*elapsed
    return calc(
      `A pressure gauge initially falls at ${start} kPa/s. Its signed rate then increases uniformly by ${gain} kPa/s each second. Find the signed pressure rate after ${elapsed} s.`,
      'kPa/s',slope,[
        [-start,'That is the initial reading on the rate channel. Include the increase accumulated since the start.','initial-condition'],
        [-slope,'The fall is slowing, but pressure is still decreasing. Keep the sign of the rate.','sign'],
        [(-start+slope)/2,'That is the mean pressure rate over the interval. The pointer changes speed right up to the requested instant.','local-global']],
      'Draw a straight line for the rate itself. Where does it cross the vertical axis?',
      'Start with a negative rate. Add the signed change per second multiplied by elapsed time.',
      `The rate starts at −${start} kPa/s and rises by ${gain} × ${elapsed} = ${fmt(gain*elapsed)} kPa/s. It reaches ${fmt(slope)} kPa/s. A negative rate can increase while the pressure keeps falling.`,
      {label:'Final pressure rate',assumptions:'Use a positive rate for increasing pressure. The model holds through the last reading.'})
  }
}
