import {calc,fmt,table} from '../author'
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
    const first=b?.14:.09,second=b?.08:.04
    return calc(
      `Two instruments have equal undamped natural frequencies. Their damping ratios are ${first} for the bench instrument and ${second} for the field instrument. After a tap each must reach 5% of its own initial envelope amplitude. Find the ratio of field settling time to bench settling time.`,
      '',first/second,[
        [second/first,'The field instrument has less damping and needs longer. The ratio of settling times inverts the ratio of decay rates.','inversion'],
        [1,'A shared natural frequency does not fix the rate of decay. The damping ratios differ.','frequency-decay']],
      'Use the free response envelope normalized by its initial value.',
      'The normalized envelope is exp(−ζωₙt). At the same threshold, ζωₙt must have the same value in each trial.',
      `Each settling time is ln(20)/(ζωₙ). The logarithm and frequency cancel, giving t_field/t_bench = ${first}/${second} = ${fmt(first/second)}. The field instrument takes longer.`,
      {label:'Field / bench time',min:0})
  },
} satisfies Checks
