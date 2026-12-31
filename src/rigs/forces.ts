import { bodyPlate, brakePlate, energyPlate, pulsePlate } from './forces-plate'
import { control, eq, eventGrid, fmt, rig, metric, plot, level, pointSeries, preset, select, series, source } from './factory'
import { choiceIndex, gravity, nonnegative, positive, radians, range, transitionGap } from './physics'
import type { Point, Values } from './types'

const book='https://openstax.org/books/university-physics-volume-1/pages/'
const freeBody=source('OpenStax University Physics I §5.7, free-body diagrams',book+'5-7-drawing-free-body-diagrams')
const newton=source('OpenStax University Physics I §5.3, Newton’s second law',book+'5-3-newtons-second-law')
const energy=source('OpenStax University Physics I §7.3, work and energy',book+'7-3-work-energy-theorem')
const power=source('OpenStax University Physics I §7.4, power',book+'7-4-power')
const momentum=source('OpenStax University Physics I §9.2, impulse and collisions',book+'9-2-impulse-and-collisions')
const mass=control('mass','Loaded sled mass','kg',8,24,.5)
const speed=control('speed','Incoming speed','m/s',.5,4,.1)

/** A 2 kg instrument rigidly secured to the sled. Drag is a prescribed
 * horizontal resistance while sliding right, independent of normal force.
 */
export function sledBoundary(v:Values,loadFraction=1) {
  choiceIndex(v.boundary,2)
  const m=positive(v.mass),mi=2
  if(m<=mi)throw new RangeError('The loaded mass must include a sled in addition to the instrument.')
  const force=nonnegative(v.pull)*range(loadFraction),a=radians(v.angle)
  const cableX=force*Math.cos(a),cableY=force*Math.sin(a)
  const normal=m*gravity-cableY
  if(normal<0)throw new RangeError('The pull lifts the sled. A contact reaction cannot pull it back down.')
  const acceleration=transitionGap(cableX,nonnegative(v.drag))/m
  const mount=mi*acceleration
  const forces=(v.boundary===0?[
    ['Cable',cableX,cableY],['Floor',-v.drag,normal],['Weight',0,-m*gravity]
  ]:v.boundary===1?[
    ['Mount',mount,mi*gravity],['Weight',0,-mi*gravity]
  ]:[
    ['Cable',cableX,cableY],['Floor',-v.drag,normal],['Weight',0,-(m-mi)*gravity],['Instrument',-mount,-mi*gravity]
  ]) as [string,number,number][]
  const bodyMass=[m,mi,m-mi][v.boundary]
  // Preserve the scale of the cancelling force components separately on each axis.
  const sumX=transitionGap(forces.reduce((s,[,x])=>s+x,0),0,Math.max(...forces.map(([,x])=>Math.abs(x))))
  const sumY=transitionGap(forces.reduce((s,[,,y])=>s+y,0),0,m*gravity)
  return {cableX,cableY,normal,acceleration,mount,bodyMass,forces,sumX,sumY}
}
const boundary=rig({
  id:'03-01',assembly:true,
  paint:(p,v,t,{baseline})=>bodyPlate(p,v,t,sledBoundary(v,t),baseline?.boundary===v.boundary?sledBoundary(baseline,t):undefined),
  title:'Where the mount force goes',
  question:'Pull the cart to the right. Does the cable pull directly on the instrument?',
  instruction:'Isolate the loaded sled, then the instrument alone. Compare the horizontal force sums and the accelerations. Finally isolate the sled without the instrument.',
  controls:[select('boundary','Isolate','Loaded sled','Instrument only','Sled without instrument'),control('pull','Cable tension','N',0,60,1),control('angle','Cable above horizontal','°',-30,60,1),control('drag','Floor resistance','N',0,25,1),mass],
  defaults:{boundary:0,pull:30,angle:30,drag:8,mass:12},
  presets:[preset('On the instrument',{boundary:1}),preset('On the sled alone',{boundary:2}),preset('Coasting with drag',{pull:0,boundary:1})],
  assumptions:'A rigid mount holds a 2 kg instrument on a sled sliding right on a level track. Loaded mass includes the instrument. The cable pulls only the sled. Floor resistance is prescribed. Each frame shows an instant at a different cable tension. Ignore rotation. Use g = 9.81 m/s².',
  sign:'Right and up are positive. The floor force combines resistance and support. Each force component belongs to the selected body.',
  limit:'A loose mount can slip or oscillate. Then the instrument and the sled can accelerate differently and need separate equations.',
  sources:[freeBody,newton],
  formula:eq`\sum F_x=m_{\rm body}a_x,\qquad \sum F_y=0`,
  symbols:'Forces in N act on the isolated mass in kg. Acceleration aₓ is in m/s². The cable angle θ is measured in degrees above the horizontal. The cable contributes F cos θ horizontally and F sin θ vertically.',
  derive:'Draw one boundary around the load and sled. The two mount forces cancel inside it. Solve for their shared acceleration, then draw a boundary around the instrument alone. Its only horizontal force comes from the mount.',
  counterexample:'A sled still moving to the right can slow down. With the cable slack, the mount must pull the instrument left to keep it on board.',
  solve:(v,t)=>{
    const q=sledBoundary(v,t)
    const axes=q.forces.map(([name,x,y])=>pointSeries(name,[[0,0],[x,y]],['Origin','Force components']))
    return {
      metrics:[metric('sumX','Horizontal sum','N',q.sumX,3),metric('sumY','Vertical sum','N',q.sumY,3),metric('bodyMass','Isolated mass','kg',q.bodyMass),metric('acceleration','Acceleration','m/s²',q.acceleration,4),metric('normal','Floor normal','N',q.normal,3),metric('mount','Mount on instrument, x','N',q.mount,3)],
      plots:[plot('External forces on this body','Horizontal','N','Vertical','N',axes,undefined,{by:'step',note:'Sample 1 places each arrow at the origin. Sample 2 gives its horizontal and vertical force components.'}),plot('Horizontal load at the mount','Cable tension','N','Mount force','N',[series('On instrument',0,60,p=>sledBoundary({...v,pull:p}).mount)],v.pull*t)],
      description:`On the ${fmt(q.bodyMass)} kg body, the external (right, up) components in N are ${q.forces.map(([name,x,y])=>name+' ('+fmt(x,3)+', '+fmt(y,3)+')').join(', ')}. The acceleration is ${fmt(q.acceleration,4)} m/s².`,
      feedback:v.boundary===0?'The mount is inside the boundary. Its equal and opposite forces cancel. Try drawing the boundary around the instrument alone.':v.boundary===1?`The mount supplies the entire horizontal force, ${fmt(q.mount,3)} N. The cable attaches to the sled outside this boundary.`:'The instrument pushes down on the sled. Its horizontal contact component is opposite to the one that the sled applies to the instrument.'
    }
  }
})

/** A finite constant brake, disconnected at rest. The endpoint reports the
 * post-release acceleration while the peak deceleration has its own reading.
 */
export function constantStop(mass:number,speed:number,brake:number,seconds:number) {
  const m=positive(mass),v=positive(speed),F=positive(brake),t=nonnegative(seconds)
  const decel=F/m,stop=m*v/F,stopped=transitionGap(t,stop)>=0
  const u=stopped?stop:t
  const final=stopped?0:Math.max(0,v-decel*t)
  const x=(v+final)*u/2
  return {decel,stop,stopped,x,final,acceleration:stopped?0:-decel,stroke:v*stop/2}
}
function brakeFrame(v:Values,t:number){
  const time=t*v.record
  return {...constantStop(v.mass,v.speed,v.brake,time),time,v}
}
const braking=rig({
  id:'03-02',assembly:true,
  paint:(p,v,t,{baseline})=>brakePlate(p,brakeFrame(v,t),baseline?brakeFrame(baseline,t):undefined),
  title:'A brake that lets go',
  question:'The brake applies the same force to a heavier sled. Does the time to rest change?',
  instruction:'Take the loaded mass from 12 to 24 kg while the brake setting stays fixed. Compare time to rest and stopping distance.',
  controls:[mass,control('brake','Brake force','N',10,120,1),speed,control('record','Observation time','s',.5,10,.1)],
  defaults:{mass:12,brake:36,speed:2,record:2},
  presets:[preset('Double mass',{mass:24}),preset('Double force',{brake:72}),preset('Record ends early',{record:.5})],
  assumptions:'Horizontal rigid sled, fixed mass, negligible rolling resistance. A constant opposing force acts from the start until zero velocity. The brake then releases. The instrument travels with the sled.',
  sign:'Positive x follows the incoming velocity. The brake setting is a magnitude. Negative acceleration reduces the rightward speed.',
  limit:'A force that continues after rest would reverse the cart. A friction brake can have a different force law near rest.',
  sources:[newton],
  formula:eq`a=-\frac{F_b}{m},\quad t_s=\frac{mv_0}{F_b},\quad x_s=\frac{v_0t_s}2`,
  symbols:'Fᵦ is braking magnitude in N, m loaded mass in kg, v₀ incoming velocity in m/s. The stop time tₛ is in s and stroke xₛ in m.',
  derive:'The vertical forces balance. Divide the negative horizontal force by mass to get the slope of velocity. The straight segment reaches zero after m v₀ divided by the brake force. Its triangular area gives the stroke.',
  counterexample:'Doubling both the mass and the brake force preserves acceleration. The cart can then stop at the same mark even though its incoming momentum doubled.',
  solve:(v,t)=>{
    const time=t*v.record,at=(s:number)=>constantStop(v.mass,v.speed,v.brake,s)
    const q=at(time)
    // Resolve the moving interval even when braking lasts less than one
    // ordinary sample. After release a single flat segment completes the record.
    const gap=transitionGap(v.record,q.stop)
    const until=gap>0?q.stop:v.record
    const motion=eventGrid(0,until,60,gap===0?v.record:q.stop,'Brake release')
    const position=motion.trace('Position',s=>at(s).x)
    const velocity:Point[]=[[0,v.speed],[until,at(until).final]]
    if(gap>0){
      velocity.push([v.record,0])
      position.points.push([v.record,q.stroke])
    }
    return {
      metrics:[metric('speed','Velocity','m/s',q.final,4),metric('a','Acceleration','m/s²',q.acceleration,4),metric('x','Position','m',q.x,4),metric('stop','Time to rest','s',q.stop,4),metric('stroke','Stopping stroke','m',q.stroke,4),metric('decel','Braking magnitude','m/s²',q.decel,4)],
      plots:[
        {...plot('Braking and release','Time','s','Velocity','m/s',[pointSeries('Velocity',velocity)],time),
          landmark:motion.landmark&&{...motion.landmark,index:1}},
        {...plot('Position along the track','Time','s','Position','m',[position],time),landmark:motion.landmark}
      ],
      description:`After ${fmt(time,4)} s the cart is ${fmt(q.x,4)} m down the track and moves at ${fmt(q.final,4)} m/s. At this brake setting it takes ${fmt(q.stop,4)} s to stop.`,
      feedback:q.stopped?'The brake has released. Extending the sloping velocity line past zero would add a force that the controller has already switched off.':transitionGap(v.record,q.stop)<0?'The recording ends before the stop. Extend it to include the rest of the velocity triangle.':`The brake removes ${fmt(q.decel,3)} m/s of speed each second until rest. A heavier load reduces that rate at the same force.`
    }
  }
})

export function brakeWork(mass:number,speed:number,stroke:number,u:number) {
  const E0=positive(mass)*positive(speed)**2/2
  const F=E0/positive(stroke),duration=2*stroke/speed
  const z=constantStop(mass,speed,F,range(u)*duration)
  const kinetic=mass*z.final**2/2
  return {E0,F,duration,kinetic,work:-F*z.x,power:-F*z.final,peak:F*speed,mean:E0/duration,x:z.x}
}
function energyFrame(v:Values,t:number){
  const q=brakeWork(v.mass,v.speed,v.stroke,t)
  return {...q,v,time:t*q.duration}
}
const work=rig({
  id:'03-03',assembly:true,
  paint:(p,v,t,{baseline})=>energyPlate(p,energyFrame(v,t),baseline?energyFrame(baseline,t):undefined),
  title:'Where the kinetic energy goes',
  question:'Give the brake twice as much track. Will it need to absorb less energy?',
  instruction:'Increase stopping stroke from 0.80 to 1.60 m. At the end compare energy absorbed and peak absorption for the two stops.',
  controls:[control('stroke','Stopping stroke','m',.2,2,.05),speed,mass],
  defaults:{stroke:.8,mass:12,speed:2},
  presets:[preset('Longer track',{stroke:1.6}),preset('Double speed',{speed:4}),preset('Short buffer',{stroke:.3})],
  assumptions:'One-dimensional translation, constant opposing force sized to stop exactly at the chosen stroke. No rotating energy, rebound, grade or parallel losses. Mechanical energy removed goes into the brake.',
  sign:'Work and power on the cart are negative during braking. The absorbed energy and peak and mean absorption rates are reported as positive magnitudes.',
  limit:'A regenerative drive sends some energy elsewhere. Brake temperature also depends on heat capacity, cooling and time between stops.',
  sources:[energy,power],
  formula:eq`-F_b d=-\tfrac12 mv_0^2,\qquad P(t)=-F_bv(t)`,
  symbols:'Fᵦ is the required force magnitude in N. Stroke d in m. Mass m in kg. Speed v in m/s. Work in J. Instantaneous power P in W.',
  derive:'The cart ends at rest. Set the work of the opposing force equal to the negative initial kinetic energy. Multiplying force by current speed gives absorption rate, greatest just as the brake engages.',
  counterexample:'Two stops may dissipate the same joules. A shorter, sharper stop delivers those joules in less time and can exceed a peak power rating.',
  solve:(v,t)=>{
    const at=(u:number)=>brakeWork(v.mass,v.speed,v.stroke,u),q=at(t),time=t*q.duration
    return {
      metrics:[metric('absorbed','Energy absorbed','J',-q.work,3),metric('kinetic','Kinetic energy','J',q.kinetic,3),metric('power','Power on sled','W',q.power,3),metric('peak','Peak absorption','W',q.peak,3),metric('average','Mean absorption','W',q.mean,3),metric('brake','Required force','N',q.F,3),metric('time','Time to rest','s',q.duration,4)],
      plots:[plot('Energy account','Time','s','Energy','J',[series('Still moving',0,q.duration,s=>at(s/q.duration).kinetic),series('Absorbed',0,q.duration,s=>-at(s/q.duration).work)],time),plot('Power on the sled','Time','s','Power','W',[pointSeries('Brake',[[0,-q.peak],[q.duration,0]])],time)],
      description:`The cart started with ${fmt(q.E0)} J. At ${fmt(time,3)} s the brake has taken ${fmt(-q.work,3)} J, leaving ${fmt(q.kinetic,3)} J in translation. Peak absorption is ${fmt(q.peak)} W.`,
      feedback:`The force stays at ${fmt(q.F,3)} N while speed falls. Peak absorption is twice the mean. Changing stroke alone leaves the initial ${fmt(q.E0)} J unchanged.`
    }
  }
})

/** Unit-area braking pulses. f is force divided by the mean magnitude,
 * area is impulse fraction, travel is integral of remaining speed fraction.
 * Signed work and impulse are reported on the sled, forward positive.
 */
export function pulse(profile:number,u:number) {
  range(u)
  switch(profile){
    case 0:return {f:1,area:u,travel:u-u*u/2,peak:1}
    case 1:{
      const z=1-u
      return u<=.5?
        {f:4*u,area:2*u*u,travel:u-2*u**3/3,peak:2}:
        {f:4*z,area:1-2*z*z,travel:.5-2*z**3/3,peak:2}
    }
    case 2:{
      const a=Math.PI*u
      return {f:u===1?0:Math.PI/2*Math.sin(a),area:(1-Math.cos(a))/2,travel:u/2+Math.sin(a)/(2*Math.PI),peak:Math.PI/2}
    }
    case 3:return {f:2*(1-u),area:2*u-u*u,travel:(1-(1-u)**3)/3,peak:2}
    default:throw new RangeError('Choose a defined braking history.')
  }
}
export function stopPulse(v:Values,u=1) {
  const impulse=positive(v.mass)*positive(v.speed)
  const mean=impulse/positive(v.duration),s=pulse(v.profile,u)
  return {mean,peak:s.peak*mean,force:-s.f*mean,J:-impulse*s.area,
    velocity:v.speed*(1-s.area),x:v.speed*v.duration*s.travel,
    stroke:v.speed*v.duration*pulse(v.profile,1).travel}
}
function pulseFrame(v:Values,t:number){
  return {...stopPulse(v,t),v,time:t*v.duration,forceAt:(u:number)=>stopPulse(v,u).force}
}
const impulse=rig({
  id:'03-04',assembly:true,
  paint:(p,v,t,{baseline})=>pulsePlate(p,pulseFrame(v,t),baseline?pulseFrame(baseline,t):undefined),
  title:'A fragile load at the stop',
  question:'The average force is within the instrument limit. Can the force peak still ruin the stop?',
  instruction:'Choose a triangle, then a half sine. Compare peak and mean forces. Try the front-loaded ramp and check how much track it uses.',
  controls:[select('profile','Force history','Constant','Triangle','Half sine','Front-loaded ramp'),control('duration','Stopping time','s',.1,1.5,.01),mass,speed],
  defaults:{profile:1,duration:.5,mass:12,speed:2},duration:4,
  presets:[preset('Constant brake',{profile:0}),preset('Smooth pulse',{profile:2}),preset('Early braking',{profile:3}),preset('Heavier instrument',{profile:2,mass:15})],
  assumptions:'A cart translates without rebound. The programmed force is the full net horizontal force on the loaded cart. Every pulse stops it in the chosen time. Force at the final instant is read just before release. Ignore flexibility of the instrument mount.',
  sign:'Incoming momentum is positive. Brake force and impulse on the cart are negative. Peak and mean refer to positive force magnitudes.',
  limit:'Two pulses with the same peak can excite the instrument differently. The exercise uses an equivalent sled force limit, without a shock qualification model.',
  sources:[momentum,newton],
  formula:eq`J=\int_0^{T} F(t)\,dt=-mv_0,\qquad |\bar F|=\frac{mv_0}T`,
  symbols:'Impulse J in N·s, force F in N, duration T in s, loaded mass m in kg, approach speed v₀ in m/s. The graph shows signed force.',
  derive:'A stop removes all incoming momentum. The rectangular force history needs height m v₀/T. A triangle with that same width needs twice the height. For a half sine the mean is 2/π of the peak. Integrating the remaining velocity gives the required stroke.',
  counterexample:'Put the maximum at the start of a falling ramp. It shares a triangle’s peak and impulse but removes momentum earlier, so it stops in a shorter distance.',
  solve:(v,t)=>{
    const q=stopPulse(v,t),T=v.duration
    return {
      metrics:[metric('peak','Peak magnitude','N',q.peak,3),metric('mean','Mean magnitude','N',q.mean,3),metric('impulse','Impulse so far','N·s',q.J,3),metric('stroke','Required stroke','m',q.stroke,4),metric('velocity','Velocity','m/s',q.velocity,4),metric('force','Force on sled','N',q.force,3),metric('x','Position','m',q.x,4)],
      plots:[plot('Force history','Time','s','Force','N',[series('Brake',0,T,z=>stopPulse(v,z/T).force,80),level('Signed mean',-q.mean)],t*T),plot('Speed to rest','Time','s','Speed','m/s',[series('Loaded cart',0,T,z=>stopPulse(v,z/T).velocity,80)],t*T)],
      description:`The stop calls for ${fmt(q.peak,3)} N peak, ${fmt(q.mean,3)} N mean and ${fmt(q.stroke,4)} m stroke. At ${fmt(t*T,4)} s the cart still moves at ${fmt(q.velocity,4)} m/s.`,
      feedback:v.profile===3?'Early force removes speed sooner. Compare the remaining area under the speed graph with a symmetric triangle.':v.profile===0?'A constant force minimizes peak magnitude at this duration. Applying it instantly may excite a flexible mounting.':`The peak reaches ${fmt(q.peak/q.mean,4)} times the mean. Stretching the stop lowers both forces and uses more track.`
    }
  },
  challenge:{
    title:'Stay inside the buffer',
    brief:'Stop a 12 kg sled entering at 2 m/s. Peak braking magnitude must stay at or below 78 N and stroke at or below 0.52 m. Choose any pulse and duration.',
    twist:'The loaded mass rises to 15 kg, still at 2 m/s. A new mount allows 90 N peak and the buffer allows 0.55 m. The force must start and finish at zero.',
    answer:{profile:2,duration:.5},
    alternate:{mass:15,profile:2,duration:.54},
    review:'The half sine delivers 24 N·s in 0.50 s with 75.40 N peak over 0.50 m. At 15 kg I lengthen the half sine to 0.54 s. It starts and ends at zero, peaks at 87.27 N and takes 0.54 m. I would measure acceleration at the instrument because a flexible mounting can amplify a smooth input.',
    tradeoff:'Allowing a 0.51 s half sine reduces the peak to 73.92 N but leaves just 10 mm of stroke. With the heavier sled, shortening the pulse to 0.53 s leaves 20 mm of stroke. The peak then rises to 88.91 N, close to the new limit.',
    check:(v,twist)=>{
      if(v.speed!==2||v.mass!==(twist?15:12))return {pass:false,reason:twist?'Use 15 kg and 2 m/s for the revised mount.':'Keep the loaded sled at 12 kg and its approach at 2 m/s.'}
      if(twist&&(pulse(v.profile,0).f!==0||pulse(v.profile,1).f!==0))return {pass:false,reason:'Inspect both ends of the force trace. The revised mount needs zero force at both.'}
      const q=stopPulse(v),limit=twist?90:78,stroke=twist?.55:.52
      if(v.profile===1){
        const first=2*v.mass*v.speed/limit,last=2*stroke/v.speed
        if(transitionGap(first,last)>0)return {pass:false,reason:
          `This symmetric triangle needs at least ${2*v.mass*v.speed}/${limit} s (about ${fmt(first,4)} s) to meet the peak limit. The ${stroke} m buffer allows at most ${fmt(last,4)} s. No duration works. ${twist?'Try a lower peak-to-mean ratio while keeping both ends at zero.':'Try a lower peak-to-mean ratio or move more of the impulse earlier.'}`}
      }
      if(transitionGap(q.peak,limit)>0)return {pass:false,reason:`The peak exceeds ${limit} N. Lengthen the pulse or reduce its peak-to-mean ratio.`}
      if(transitionGap(q.stroke,stroke)>0)return {pass:false,reason:`The stop needs more than ${stroke} m. Shorten it or move more impulse earlier in the stop.`}
      return {pass:true,reason:`The stop uses ${fmt(q.stroke,4)} m with a peak of ${fmt(q.peak,3)} N. The impulse on the cart is ${fmt(q.J)} N·s.`}
    }
  }
})
export default [boundary,braking,work,impulse]
