import { angular, choiceIndex, finite, nonnegative, positive, range, transitionGap } from './physics'
import { control, eq, eventGrid, fmt, rig, metric, plot, pointSeries, preset, select, series, source } from './factory'
import { forcedPlate, freePlate } from './vibration-echo'
import { beltPlate, spoolPlate } from './vibration-drive'
import type { Plot, Point, Values } from './types'

const textbook='https://openstax.org/books/university-physics-volume-1/pages/'
const rotation=source('OpenStax University Physics I §10.2, angular acceleration',textbook+'10-2-rotation-with-constant-angular-acceleration')
const inertia=source('OpenStax University Physics I §10.7, rotational dynamics',textbook+'10-7-newtons-second-law-for-rotation')
const damping=source('OpenStax University Physics I §15.5, damped oscillations',textbook+'15-5-damped-oscillations')
const forced=source('OpenStax University Physics I §15.6, forced oscillations',textbook+'15-6-forced-oscillations')
const shaping=source('NASA NTRS 19950024365, input shaping and residual vibration','https://ntrs.nasa.gov/citations/19950024365')
const tau=2*Math.PI
const radius=control('radius','Pulley pitch radius','mm',5,25,.5)
const mass=control('mass','Toolhead mass','kg',.1,.5,.01)
const stiffness=control('stiffness','Lateral stiffness','kN/m',20,120,1)
const nominal={mass:.2,stiffness:80,damping:.02}
const start={...nominal,amplitude:.4}

/** Input speed and its rate use revolutions per minute. Time is seconds. */
export function pulley(v:Values,t=1) {
  const time=positive(v.duration)*range(t),r=positive(v.radius)/1000
  const start=finite(v.speed)*tau/60,alpha=finite(v.rate)*tau/60
  const angle=time*transitionGap(start,-alpha*time/2),omega=transitionGap(start,-alpha*time)
  return {time,angle,omega,alpha,x:angle*r,velocity:omega*r,tangent:alpha*r,normal:omega**2*r}
}

/** A signed ramp can turn and reach the starting mark again before the
 * first regular sample. Speed vanishes at t*, position returns at 2t*. */
function pulleyRecord(v:Values){
  const rpm=(s:number)=>transitionGap(v.speed,-v.rate*s)
  const final=rpm(v.duration)
  const stop=v.speed>0&&v.rate<0&&final<=0?(final===0?v.duration:-v.speed/v.rate):-1
  const grid=eventGrid(0,v.duration,40,stop,final===0?'Zero speed at end':'Reversal')
  const travel=grid.trace('Toolhead',s=>pulley(v,s/v.duration).x*1000)
  if(grid.landmark&&rpm(v.duration/2)<=0){
    const home=rpm(v.duration/2)===0?v.duration:2*stop
    const i=travel.points.findIndex(([s])=>transitionGap(s,home)>=0)
    const coincident=transitionGap(travel.points[i][0],home)===0
    travel.points.splice(i,coincident?1:0,[home,0])
    travel.sampleLabels=travel.points.map((_,j)=>i===j?'Back at start':'')
  }
  const shaft=pointSeries('Shaft',travel.points.map(([s]):Point=>[s,rpm(s)]),travel.sampleLabels)
  return {travel,shaft,landmark:grid.landmark}
}

function beltBounds(v:Values,z:ReturnType<typeof pulley>){
  const end=pulley(v).x*1000
  const turn=v.rate<0&&v.speed>0?-v.speed/(v.rate*v.duration):0
  const peak=turn>0&&turn<1?pulley(v,turn).x*1000:0
  return {lo:Math.min(0,end),hi:Math.max(0,end,peak),position:z.x*1000}
}

const belt=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>{
    const z=pulley(v,t),prior=baseline&&pulley(baseline,t)
    beltPlate(p,v,z,beltBounds(v,z),prior&&baseline?{z:prior,travel:beltBounds(baseline,prior)}:undefined)
  },
  id:'07-01',title:'From motor turns to print travel',
  question:'A larger pulley moves more belt per turn. Does it also change how fast the motor turns?',
  instruction:'Increase pulley pitch radius from 10 to 20 mm with the same motor command. Compare net turns and final belt position.',
  controls:[radius,control('speed','Initial speed','rpm',0,600,5),control('rate','Speed ramp','rpm/s',-1200,1200,10),control('duration','Ramp duration','s',.1,1,.05)],
  defaults:{radius:10,speed:300,rate:600,duration:.25},
  presets:[preset('Double the radius',{radius:20}),preset('Steady rotation',{rate:0}),preset('Turn back',{rate:-1200,duration:.5})],
  assumptions:'A rigid circular pulley drives an inextensible belt at its pitch radius without slip. The motor follows a constant angular acceleration, even through a commanded reversal.',
  sign:'Positive rotation advances the toolhead to the right. Belt position is signed travel from the starting mark. The inward acceleration is a magnitude on the pulley rim.',
  limit:'The inward acceleration describes the point on the pulley. The toolhead travels on a straight guide. Slip, compliance and missing motor torque break the position mapping.',
  sources:[rotation],
  formula:eq`\theta=\omega_0t+\tfrac12\alpha t^2,\quad x=r\theta,\quad v=r\omega`,
  symbols:'Pitch radius r in m, angle θ in rad, angular velocity ω in rad/s and acceleration α in rad/s². Multiply rpm by 2π/60. Position x in m and velocity v in m/s.',
  derive:'Unwrap a small arc of the pitch circle. The belt advances by the arc length. For a fixed radius, differentiating the arc length gives belt velocity and a second derivative gives tangential acceleration.',
  counterexample:'At constant angular speed the belt can have zero tangential acceleration while a tooth still accelerates inward as its direction changes.',
  solve:(v,t)=>{
    const z=pulley(v,t),{travel,shaft,landmark}=pulleyRecord(v)
    return {
      metrics:[metric('travel','Belt position','mm',z.x*1000,3),metric('omega','Angular velocity','rad/s',z.omega,3),metric('speed','Belt velocity','m/s',z.velocity,4),metric('turns','Net turns','rev',z.angle/tau,4),metric('tangent','Tangential acceleration','m/s²',z.tangent,3),metric('normal','Inward acceleration','m/s²',z.normal,3)],
      plots:[
        {...plot('Belt travel','Time','s','Position','mm',[travel],z.time),landmark},
        {...plot('Commanded motor rate','Time','s','Angular velocity','rpm',[shaft],z.time),landmark}
      ],
      description:`At ${fmt(z.time,4)} s the shaft has turned ${fmt(z.angle/tau,4)} revolutions net. The belt is at ${fmt(z.x*1000,3)} mm and travels at ${fmt(z.velocity,4)} m/s.`,
      feedback:z.omega===0?!v.rate?'The shaft is stationary. Choose a starting speed or a nonzero ramp.':'Velocity is zero at this instant. The tangential acceleration still acts, while the inward acceleration vanishes.':
        z.omega<0?!v.speed?'The pulley started at rest and turned backward. Both belt position and velocity are negative.':
          z.angle===0?'The belt has returned to its starting mark. The motor is already turning backward.':
          z.angle>0?'The belt is moving left but remains to the right of its starting mark. Find the reversal in both tables.':
          'The belt has passed its starting mark. Compare the time of reversal with the later return to zero position.':
        !v.rate?'Only the direction of a rim point’s velocity changes. The straight belt run has fixed speed.':'The shaft follows the same speed command at either radius. Check the torque needed before choosing the larger pulley.'
    }
  }
})

export function rotorDrive(v:Values,t=1){
  const radius=positive(v.radius)/1000,m=positive(v.mass),J=positive(v.rotor)*1e-6
  const load=m*radius**2,total=J+load
  const torque=nonnegative(v.torque)-nonnegative(v.drag)
  if(torque<0)throw new RangeError('The prescribed resisting torque exceeds the drive at rest.')
  const alpha=torque/total,time=positive(v.duration)*1e-3*range(t)
  const omega=alpha*time,a=alpha*radius
  return {time,load,total,alpha,omega,a,speed:omega*radius,force:m*a,energy:total*omega**2/2}
}
const spool=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>spoolPlate(p,v,rotorDrive(v,t),rotorDrive(v),
    baseline&&{q:rotorDrive(baseline,t),end:rotorDrive(baseline)}),
  id:'07-02',title:'One pulse, three pulleys',
  question:'With the same motor torque, does a larger pulley always accelerate the print head faster?',
  instruction:'Try pulley radii of 5, 10 and 20 mm. Which gives the greatest head acceleration? Compare the reflected inertia at each radius.',
  controls:[radius,mass,control('rotor','Motor and pulley inertia','kg·mm²',5,80,1),control('torque','Drive torque','N·m',.04,.15,.005),control('drag','Opposing torque','N·m',0,.04,.005),control('duration','Torque pulse','ms',5,50,1)],
  defaults:{radius:10,mass:.2,rotor:20,torque:.08,drag:.02,duration:20},
  presets:[preset('Small pulley',{radius:5}),preset('Large pulley',{radius:20}),preset('Heavier toolhead',{mass:.4}),preset('Balanced torques',{torque:.04,drag:.04})],
  assumptions:'The drive starts from rest. The net torque is constant for the pulse. The belt is massless and does not slip. Treat shaft inertia as an independent input, held fixed during a radius sweep. Resistance never exceeds the drive.',
  sign:'The driving torque and forward belt acceleration are positive. The opposing torque setting is a magnitude.',
  limit:'Actual pulley inertia changes with geometry. A real motor’s available torque also depends on speed and its controller.',
  sources:[inertia,rotation],
  formula:eq`J_{\rm eq}=J_r+mr^2,\quad \alpha=\frac{T-T_f}{J_{\rm eq}},\quad a=r\alpha`,
  symbols:'Shaft inertia Jᵣ in kg·m², moving mass m in kg and radius r in m. Torque T and loss T𝒻 in N·m. Angular acceleration α in rad/s², linear acceleration a in m/s².',
  derive:'The belt accelerates the head with force m r α. Its resisting moment on the pulley is another factor of r larger. Adding the shaft contribution gives the effective inertia. At fixed positive net torque, linear acceleration peaks where m r² equals shaft inertia.',
  counterexample:'A radius much larger than the matching radius makes the load term dominate. Linear acceleration then falls nearly in inverse proportion to radius.',
  solve:(v,t)=>{
    const z=rotorDrive(v,t),best=Math.sqrt(v.rotor/v.mass)
    const low=transitionGap(best,5),high=transitionGap(best,25)
    const compare=low<0?'The peak lies below the available radii.':
      high>0?'The peak lies above the available radii.':
      low===0?'The peak is at the smallest available radius. Compare it with a larger pulley.':
      high===0?'The peak is at the largest available radius. Compare it with a smaller pulley.':
      'Compare one radius on each side of that peak.'
    return {
      metrics:[metric('a','Head acceleration','m/s²',z.a,3),metric('alpha','Angular acceleration','rad/s²',z.alpha,3),metric('load','Reflected inertia','kg·mm²',z.load*1e6,3),metric('total','Total inertia','kg·mm²',z.total*1e6,3),metric('speed','Head velocity','m/s',z.speed,4),metric('force','Belt force','N',z.force,3),metric('energy','Kinetic energy','J',z.energy,5)],
      plots:[plot('Radius tradeoff','Pitch radius','mm','Acceleration','m/s²',[series('Toolhead',5,25,r=>rotorDrive({...v,radius:r}).a,80)],v.radius),plot('Torque pulse','Time','ms','Speed','m/s',[pointSeries('Toolhead',[[0,0],[v.duration,rotorDrive(v).speed]])],z.time*1000)],
      description:`The moving mass contributes ${fmt(z.load*1e6,3)} kg·mm² at the shaft. After ${fmt(z.time*1000,3)} ms the head reaches ${fmt(z.speed,4)} m/s at ${fmt(z.a,3)} m/s².`,
      feedback:!z.alpha?'The opposing torque consumes the entire drive torque. No radius can accelerate the head in this case.':`The two inertias match at ${fmt(best,3)} mm. ${compare}`
    }
  }
})

/** One underdamped mode. Integration is analytic. All rates are per second. */
export function printMode(v:Values) {
  const omega=angular(positive(v.stiffness)*1e3,v.mass)
  const z=range(v.damping,0,.25),decay=z*omega
  const wd=omega*Math.sqrt(1-z*z)
  return {omega,decay,wd,fn:omega/tau,fd:wd/tau,resonance:omega*Math.sqrt(1-2*z*z)/tau}
}
function release(q:ReturnType<typeof printMode>,time:number) {
  const t=nonnegative(time)
  return Math.exp(-q.decay*t)*(Math.cos(q.wd*t)+(q.decay/q.wd)*Math.sin(q.wd*t))
}
export function toolheadResponse(v:Values,time:number) {
  const q=printMode(v),A=nonnegative(v.amplitude)/1000
  const x=A*release(q,time),envelope=A*q.omega/q.wd*Math.exp(-q.decay*time)
  return {x,envelope,...q}
}
const samples=480,span=.12
const simulated=Array.from({length:samples+1},(_,i):Point=>[120*i/samples,toolheadResponse(start,span*i/samples).x*1000])
/** Time in ms, displacement in mm, including release and the last sample. */
export function releaseSamples(v:Values):Point[]{
  const q=printMode(v), offset=nonnegative(v.amplitude)
  return simulated.map(([ms])=>[ms,offset*release(q,ms*.001)])
}
export function releaseTrace(v:Values){
  const points=releaseSamples(v)
  const error=Math.sqrt(points.reduce((s,[,x],i)=>s+(x-simulated[i][1])**2,0)/points.length)
  return {points,error}
}
function releaseFeedback(v:Values,error:number) {
  if(!v.trace)return !v.damping?'The undamped head repeats the release amplitude. Its natural and observed frequencies coincide.':'At a fixed printing speed, a longer vibration period leaves more distance between echoes. Doubling mass at fixed stiffness and damping ratio stretches this spacing by √2.'
  if(transitionGap(v.amplitude,start.amplitude))return 'Check the first sample. It fixes the reference release offset at 0.40 mm. An average error across the whole record can hide a mismatch there.'
  if(transitionGap(v.mass,start.mass))return error<.002
    ? 'The traces agree within 0.002 mm RMS, yet the simulated reference specifies a different mass of 0.20 kg. At fixed damping ratio the motion can identify k/m without resolving either quantity alone.'
    : 'The reference test used 0.20 kg. Restore that known mass before fitting stiffness.'
  return error<.002?'The traces agree within 0.002 mm RMS. Try scaling stiffness and mass together to see what the fit cannot determine.':'Align several peaks before comparing their heights. Wrong stiffness shifts the phase a little more with each cycle.'
}
function releaseOffset(v:Values){
  const q=printMode(v)
  return (s:number)=>v.amplitude*release(q,s)
}
export const ringing=rig({
  paint:(p,v,t,{baseline})=>freePlate(p,v,toolheadResponse(v,t*span),{
    time:t*span,span,error:releaseOffset(v),prior:baseline&&releaseOffset(baseline)
  },v.trace?simulated:undefined),
  id:'07-03',title:'The echo behind the corner',
  question:'Double the toolhead mass. Will the spacing between ripples double too?',
  instruction:'Change toolhead mass from 0.20 to 0.40 kg. Read natural frequency and damped period before and after, then compare the ratios.',
  controls:[mass,stiffness,control('damping','Damping ratio','',0,.25,.005),control('amplitude','Release offset','mm',.1,.8,.01),select('trace','Reference','Hidden','Simulated release')],
  defaults:{...start,trace:0},duration:6,
  presets:[preset('Double mass',{mass:.4}),preset('Fit the trace',{trace:1,stiffness:65,damping:.06}),preset('No damping',{damping:0}),preset('Same ratio',{mass:.25,stiffness:100,trace:1})],
  assumptions:'One linear mode, released from rest without forcing. The control sets damping ratio ζ. At fixed nonzero ζ, changing mass or stiffness alone changes the viscous coefficient c = 2ζ√(km). Print spacing assumes uniform forward speed. The simulated reference uses a known mass of 0.20 kg and release of 0.40 mm.',
  sign:'Displacement is measured from the equilibrium centerline. A positive displacement points toward the operator. The 120 ms record contains 481 evenly spaced simulated samples.',
  limit:'Matching a single ring-down does not identify mass and stiffness separately. A flexible frame or several vibration modes can produce more than one period.',
  sources:[damping],
  formula:eq`\omega_n=\sqrt{k/m},\quad \omega_d=\omega_n\sqrt{1-\zeta^2},\quad f_d=\omega_d/(2\pi)`,
  symbols:'Stiffness k in N/m, mass m in kg and viscous coefficient c in N·s/m. Damping ratio ζ is a fraction of critical damping. Angular frequencies are in rad/s. Divide by 2π to get Hz.',
  derive:'A restoring spring force −kx opposes displacement. Equating it to mass times acceleration gives the undamped frequency. Viscous damping adds an exponential decay at ζωₙ and reduces the oscillation rate. A zero-velocity release requires both sine and cosine terms.',
  counterexample:'Scaling both mass and stiffness by 1.25 leaves the same frequency. With the same damping ratio and release offset, the entire displacement trace is indistinguishable.',
  solve:(v,t)=>{
    const q=toolheadResponse(v,t*span)
    // A fit needs every release sample. A frequency reading only needs the mode.
    const fit=v.trace?releaseTrace(v):undefined
    let curves:Plot[]|undefined
    return {
      metrics:[metric('frequency','Natural frequency','Hz',q.fn,4),metric('damped','Damped frequency','Hz',q.fd,4),metric('period','Damped period','ms',1000/q.fd,4),metric('offset','Position error','mm',q.x*1000,5),metric('decay','Decay rate','s⁻¹',q.decay,4),...(fit?[metric('fit','RMS fit error','mm',fit.error,5)]:[])],
      get plots(){
        if(curves)return curves
        const points=fit?.points??releaseSamples(v)
        // Compare the release and both bounds at identical times.
        const bounds=(s:number)=>pointSeries(s===1?'Envelope +':'Envelope −',
          points.map(([ms]):Point=>[ms,s*v.amplitude*q.omega/q.wd*Math.exp(-q.decay*ms/1000)]))
        curves=[plot('Release from rest','Time','ms','Offset','mm',[
          pointSeries('Model',points),
          ...(fit?[pointSeries('Simulated target',simulated.map(([x,y])=>[x,y]))]:[]),
          bounds(1),bounds(-1)
        ],120*t)]
        return curves
      },
      description:`A ${fmt(v.amplitude)} mm release oscillates every ${fmt(1000/q.fd,4)} ms. At ${fmt(120*t,3)} ms the head is ${fmt(q.x*1000,5)} mm from center on the signed axis.${fit?' RMS disagreement is '+fmt(fit.error,5)+' mm.':''}`,
      feedback:releaseFeedback(v,fit?.error??0)
    }
  }
})

/** Two copies of a command. Unit DC gain preserves the endpoint.
 * Compensation matches the decay over the chosen delay. Phase cancellation
 * also requires a delay equal to an odd half-period of the damped mode.
 */
export function inputShape(v:Values) {
  choiceIndex(v.profile,2)
  const q=printMode(v)
  if(!q.decay)throw new RangeError('The forced experiment requires positive damping at resonance.')
  const delay=v.profile===0?0:positive(v.delay)*1e-3
  const ratio=v.profile===0?0:v.profile===1?1:Math.exp(-q.decay*delay)
  const first=1/(1+ratio),second=ratio/(1+ratio)
  const decay=first*Math.exp(-q.decay*delay),angle=q.wd*delay
  const residual=.0004*(q.omega/q.wd)*Math.hypot(decay*Math.cos(angle)+second,decay*Math.sin(angle))
  const settle=delay+(residual>.00002?Math.log(residual/.00002)/q.decay:0)
  const error=(seconds:number)=>{
    const late=seconds<delay?1:release(q,seconds-delay)
    return -.0004*(first*release(q,seconds)+second*late)
  }
  const harmonic=(frequency:number)=>{
    const w=tau*nonnegative(frequency),r=w/q.omega
    const re=first+second*Math.cos(w*delay),im=-second*Math.sin(w*delay)
    const real=1-r*r,imaginary=2*r*v.damping
    const scale=nonnegative(v.force)/(v.stiffness*1e3)/(real**2+imaginary**2)
    const x=(re*real+im*imaginary)*scale,y=(im*real-re*imaginary)*scale
    return {amplitude:Math.hypot(x,y),at:(seconds:number)=>x*Math.cos(w*seconds)-y*Math.sin(w*seconds)}
  }
  return {first,second,delay,residual,settle,error,harmonic,...q}
}
function amplitudeSweep(v:Values,q:ReturnType<typeof inputShape>):Point[] {
  // Include the drive frequency and closely sample the narrow resonant region.
  const hz=new Set(Array.from({length:221},(_,i)=>i))
  hz.add(v.frequency)
  hz.add(q.resonance)
  for(let i=-40;i<=40;i++)hz.add(q.resonance+i*.05)
  return [...hz].sort((a,b)=>a-b).map(f=>[f,q.harmonic(f).amplitude*1000])
}
const ghost=rig({
  paint:(p,v,t,{baseline})=>forcedPlate(p,v,t,inputShape(v),
    baseline&&{q:inputShape(baseline),frequency:baseline.frequency}),
  id:'07-04',title:'Cancel the corner echo',
  question:'Can a second command quiet the print head without slowing the whole print?',
  instruction:'Compare one command, two equal parts and a damping-compensated pair. Which leaves the smallest residual? Check what happens to command duration.',
  controls:[select('profile','Command shape','Single command','Two equal parts','Damping compensated'),control('delay','Split delay','ms',2,18,.01),control('frequency','Periodic drive','Hz',20,200,1),control('force','Harmonic force','N',.5,4,.1),mass,stiffness,control('damping','Damping ratio','',.01,.25,.005)],
  defaults:{...nominal,frequency:95,force:2,profile:0,delay:5},duration:6,
  presets:[preset('Equal parts',{profile:1}),preset('Compensate decay',{profile:2}),preset('Heavier head',{profile:2,mass:.25,frequency:90})],
  assumptions:'One underdamped mode. Two separate tests share the same command filter. A 0.40 mm equilibrium step excites free vibration. A sinusoidal force tests steady response. The split repeats a fraction of the command after a delay. Its weights sum to one. The original command lasts 80 ms.',
  sign:'Positive error means beyond the final mark. Residual is an envelope bound after the last step. The settling bound gives a time by which the corner error stays within ±0.020 mm. Periodic amplitude is a magnitude. The listed resonance belongs to the unfiltered force response.',
  limit:'A second mode or drifting resonance spoils exact cancellation. The filter only acts on commanded forces. An external periodic disturbance enters downstream of it.',
  sources:[damping,forced,shaping],
  formula:eq`X=\frac{(F_0/k)|w_1+w_2e^{-i\omega d}|}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\quad r=\omega/\omega_n`,
  symbols:'Force amplitude F₀ in N, k in N/m, drive angular frequency ω in rad/s and delay d in s. The damping ratio ζ is dimensionless. The undamped natural angular frequency ωₙ is in rad/s. Split fractions w₁ + w₂ = 1. The magnitude of their complex sum accounts for relative phase. Steady amplitude X in m.',
  derive:'The second step launches its own vibration. Half a damped period later the first oscillation points the other way and has shrunk by exp(−ζωₙd). Use that factor as the ratio of second to first step. For the separate periodic test, the two delayed forces add as vectors before the oscillator responds.',
  counterexample:'A pair that cancels a free release can leave a small forced oscillation. The forcing may have a different frequency, and unequal weights cannot cancel two steady sinusoids exactly.',
  solve:(v,t)=>{
    const q=inputShape(v),drive=q.harmonic(v.frequency),time=.1*t
    // An inverse search needs the actual readings at each candidate, but it
    // never opens the three plots. Build them once on the first request for data.
    let curves:Plot[]|undefined
    return {
      metrics:[metric('steady','Steady amplitude','mm',drive.amplitude*1e3,5),metric('residual','Residual bound','mm',q.residual*1e3,6),metric('settle','Within band by','ms',q.settle*1e3,3),metric('duration','Command duration','ms',80+q.delay*1e3,3),metric('resonance','Unfiltered peak','Hz',q.resonance,4),metric('damped','Free oscillation','Hz',q.fd,4),metric('natural','Natural frequency','Hz',q.fn,4),metric('error','Corner error','mm',q.error(time)*1e3,5),metric('first','First step','%',100*q.first,3)],
      get plots(){
        if(curves)return curves
        const native=inputShape({...v,profile:0})
        curves=[plot('Corner step response','Time','ms','Error','mm',[series('Selected command',0,100,ms=>1000*q.error(ms/1000),400),series('Single command',0,100,ms=>1000*native.error(ms/1000),400)],time*1000),
          plot('Steady periodic test','Drive frequency','Hz','Amplitude','mm',[pointSeries('Filtered drive',amplitudeSweep(v,q)),pointSeries('Unfiltered drive',amplitudeSweep(v,native))],v.frequency),
          plot('Periodic motion after settling','Time','ms','Offset','mm',[series('Steady motion',0,100,ms=>1000*drive.at(ms/1000),400)],time*1000)]
        return curves
      },
      description:`The corner command adds ${fmt(1000*q.delay,3)} ms and leaves at most ${fmt(1000*q.residual,6)} mm of residual vibration. The separate ${fmt(v.frequency)} Hz force produces ${fmt(drive.amplitude*1000,5)} mm steady amplitude.`,
      feedback:v.profile===0?'Compare the unfiltered peak with the free oscillation frequency. A split command can reduce ringing by cancelling the first oscillation.':
        v.profile===1?'Equal steps ignore the decay before the second step. Compare the residual with a compensated pair at the same delay.':
        transitionGap(q.residual,.000006,.0004)>0?'Move the delay toward half a damped period. Check how much the first step has decayed when the second arrives.':
        Math.cos(q.wd*q.delay)>0?`The two vibrations reinforce here. The first has already decayed and the second step is only ${fmt(q.second*100,2)}% of the move. Try a shorter delay near half a damped period.`:
        'The two step responses oppose each other. Check the steady periodic result separately and repeat with a different head mass.'
    }
  },
  challenge:{
    title:'Quiet the corner, keep the pace',
    brief:'Use 0.20 kg, 80 kN/m and damping ratio 0.02. For a 2 N drive at 95 Hz, stay at or below 0.025 mm steady amplitude. For the corner test keep residual at or below 0.006 mm and total command time at or below 85.2 ms.',
    twist:'The head now weighs 0.25 kg and the 2 N drive repeats at 90 Hz. Keep the same stiffness, damping ratio and displacement limits. Total command time may reach 85.8 ms.',
    answer:{profile:2,delay:4.97},
    alternate:{mass:.25,frequency:90,profile:2,delay:5.55},
    review:'I used a decay-compensated pair 4.97 ms apart. The free residual bound is 0.00021 mm and the 95 Hz response is 0.02007 mm. With 0.25 kg I retuned to 5.55 ms. This leaves 0.00052 mm after the corner and 0.01964 mm at 90 Hz. I would check for another frame mode before using the result on a printer.',
    tradeoff:'Advancing the second command by 0.01 ms saves only that much time. At 4.96 ms spacing the residual rises to 0.00102 mm. For the heavier head, 5.54 ms gives 0.00161 mm. Both pass, but the extra motion can matter to a finer print.',
    check:(v,twist)=>{
      if(Math.abs(v.mass-(twist?.25:.2))>1e-9||v.frequency!==(twist?90:95)||v.force!==2||v.stiffness!==80||Math.abs(v.damping-.02)>1e-9)
        return {pass:false,reason:twist?'Load “Heavier head” and adjust only the command shape and delay.':'Restore the 0.20 kg head, 80 kN/m, 0.02 damping ratio and 2 N at 95 Hz.'}
      const q=inputShape(v),X=1000*q.harmonic(v.frequency).amplitude
      if(1000*q.delay>(twist?5.8:5.2)+1e-9)return {pass:false,reason:'The second command arrives too late for this timing budget. Try the shortest cancelling delay.'}
      if(transitionGap(q.residual,.000006,.0004)>0)return {pass:false,reason:'The corner still rings. Check the phase between the two releases and the fraction lost to damping.'}
      if(transitionGap(X,.025)>0)return {pass:false,reason:'The corner passes. Check the periodic amplitude at the specified drive frequency.'}
      return {pass:true,reason:`The command takes ${fmt(80+1000*q.delay)} ms. The free residual is bounded by ${fmt(1000*q.residual,6)} mm and the periodic amplitude is ${fmt(X,5)} mm.`}
    }
  }
})
export default [belt,spool,ringing,ghost]
