import {apparatus,calc,fmt,table} from '../author'
import type {Checks} from './attach'

export default {
  '07-02-apply':({b})=>{
    const count=b?4:6,m=b?.85:.35,r=b?.12:.22
    const contribution=m*r*r
    return calc(
      `A turntable carries ${count} identical trim weights in opposite pairs. Each has mass ${m*1000} g and lies ${r*1000} mm from the spin axis. Treat the weights as point masses. How much rotational inertia do they add in total?`,
      'kg·m²',count*contribution,[
        [contribution,'This is the contribution of one weight. Include each member of every pair.','sum'],
        [0,'Opposite positions can balance a rotor, while the distances squared make each added inertia positive.','sign']],
      'Calculate the inertia of one point mass about the specified axle.',
      'Convert grams to kilograms and millimeters to meters. Add mr² for every added part.',
      `Each weight adds ${m} × ${r}² = ${fmt(contribution)} kg·m². All ${count} contributions are positive, for a total of ${fmt(count*contribution)} kg·m².`,
      {label:'Added inertia',min:0,source:'https://openstax.org/books/university-physics-volume-1/pages/10-4-moment-of-inertia-and-rotational-kinetic-energy'})
  },
  '07-02-exit':({b})=>{
    const a=b?4:6,c=b?12:16,t=b?4.08:3.48,u=b?9.04:7.28
    const I=(u-t)/(c-a)
    return calc(
      'A spindle passes the same speed during two acceleration trials. The resisting torque is constant but unknown. Both drives turn the spindle in the same direction. Find the total rotating inertia referred to the spindle.',
      'kg·m²',I,[
        [t/a,'The first motor reading also supplies the resisting torque. A ratio from one trial includes that offset.','intercept'],
        [1/I,'That ratio describes how much the acceleration changes per unit torque. Inertia has the reciprocal units.','inversion']],
      'Write a torque balance for each trial using the same unknown resistance.',
      'Subtract the balances to cancel resistance. The slope of applied torque against angular acceleration is inertia.',
      `The torque change is ${fmt(u-t)} N·m for an acceleration change of ${c-a} rad/s². The slope is ${fmt(I)} kg·m². Substituting either trial leaves ${fmt(t-I*a)} N·m of resisting torque.`,
      {label:'Spindle inertia',min:0,figure:table(['Trial','Motor torque (N·m)','Angular acceleration (rad/s²)'],[['Low',t,a],['High',u,c]],'Both measurements refer to the spindle axle.')})
  },
  '07-03-apply':({b})=>{
    const count=b?4:3,k=b?6.75:3.6,m=b?3.18:2.3
    const f=Math.sqrt(1000*k/m)/(2*Math.PI)
    return calc(
      `A tray of total moving mass ${m} kg floats on ${count} identical vertical springs, each rated at ${k} kN/m. A guide keeps the tray level and permits vertical translation. Find the undamped bounce frequency in hertz.`,
      'Hz',f*Math.sqrt(count),[
        [f,'That frequency uses only one support. A vertical translation deflects every spring under the tray.','parallel-branch'],
        [f/Math.sqrt(count),'A series chain would divide the displacement between springs. The tray gives every support the full displacement.','series-parallel']],
      'Imagine the tray moving down a millimeter. Count the restoring force contributions.',
      'Use total spring stiffness in N/m and take the square root of stiffness over moving mass. Convert radians per second to cycles per second.',
      `The springs act in parallel, for ${count} × ${k*1000} = ${count*k*1000} N/m. The angular frequency is ${fmt(Math.sqrt(count*k*1000/m))} rad/s. Dividing by 2π gives ${fmt(f*Math.sqrt(count))} Hz.`,
      {label:'Bounce frequency',min:0})
  },
  '07-04-exit':({b})=>{
    const initial=b?3:2.7,limit=b?.25:.18,rate=b?3.25:4.8
    const time=Math.log(initial/limit)/rate
    return calc(
      `A sensor oscillates after the carriage stops. Its displacement envelope is A(t) = ${initial} exp(−${rate}t) mm with time in seconds. The readout is permitted once the entire envelope is at most ${limit} mm. What is the earliest permitted time?`,
      's',time,[
        [1/rate,'One time constant leaves a fraction 1/e of the initial envelope. Compare that remaining amplitude with the readout limit.','time-constant'],
        [initial/limit/rate,'The amplitude ratio appears inside an exponential equation. Take a logarithm before dividing by the decay rate.','logarithm']],
      'Track the positive envelope rather than a zero crossing of the vibration.',
      'Set A equal to the limit and solve for t using the natural logarithm.',
      `The required reduction factor is ${fmt(initial/limit)}. Solving exp(${rate}t) = ${fmt(initial/limit)} gives t = ln(${fmt(initial/limit)})/${rate} = ${fmt(time)} s. The envelope keeps falling after this instant.`,
      {label:'Waiting time',min:0})
  },
  '07-04-apply':({b})=>{
    const bench=b?.12:.08,field=b?.08:.1,elapsed=b?1.2:1.5,fraction=b?25:20
    const interval=elapsed*bench/field,total=2*interval
    return calc(
      `A bench sensor with damping ratio ${bench} takes ${elapsed} s to reach ${fraction}% of its initial envelope amplitude. A field sensor has the same undamped natural frequency and damping ratio ${field}. How many seconds after release does its envelope reach ${fmt(fraction**2/100)}% of its own initial amplitude?`,
      's',total,[
        [interval,`At this time the field sensor is down to ${fraction}%. What fraction of that amplitude must remain at the target?`,'interval-count'],
        [2*elapsed*field/bench,'The decay rate scales with damping ratio. A higher rate takes less time to reach the same fraction.','inversion'],
        [2*elapsed,'This counts two reductions at the bench rate. Even with identical natural frequencies, the two decay rates differ.','frequency-decay']],
      'What fraction remains if you apply the bench reduction twice in succession?',
      'The envelope fraction is exp(−ζωₙt). For one equal fraction the two values of ζt agree. Count how many equal intervals the field sensor needs.',
      `One reduction to ${fraction}% takes ${elapsed} × ${bench}/${field} = ${fmt(interval)} s in the field. The target fraction is (${fraction}/100)². It takes two equal intervals to get there, or ${fmt(total)} s after release.`,
      {figure:apparatus('trigger',[['Bench damping ratio',bench],['Observed interval (s)',elapsed],['Bench target (%)',fraction],['Field damping ratio',field],['Field target (%)',fraction**2/100]],
        'The bench trace decays from its initial envelope to a measured fraction. The field sensor starts a separate clock and uses its own target. Both share the same natural frequency.'),
        label:'Elapsed time',min:0,assumptions:'Both sensors have a single underdamped mode and decay freely from a nonzero envelope. Model the continuous envelope, independent of oscillation phase.'})
  },
} satisfies Checks

export const followups:Checks={
  '07-04-apply':({b})=>{
    const speed=b?210:180, span=b?15:8, count=b?6:5
    const frequency=(count-1)*speed/span
    return calc(
      `A cutter feeds at ${speed} mm/s. The first and last of ${count} consecutive raised ridges on the finished edge are ${span} mm apart. What vibration frequency made this pattern?`,
      'Hz',frequency,[
        [1/frequency,'This is the time for one complete cycle in seconds. The readout asks for the number of cycles in a second.','inversion'],
        [frequency/2,'Successive high ridges are crests on the same side. There is one full cycle between them.','half-cycle']],
      'Count the gaps from the first ridge to the last, then find the elapsed time.',
      'Each gap spans one cycle. Divide the number of intervals by the transit time over the marked span.',
      `The first and last ridges span ${count-1} complete cycles in ${span}/${speed} s. The frequency is ${count-1} × ${speed}/${span} = ${fmt(frequency)} Hz.`,
      {label:'Vibration frequency',min:0,assumptions:'Feed speed is constant. Each positive crest of one mode leaves a ridge. Tool rotation adds no other marks.'})
  }
}
