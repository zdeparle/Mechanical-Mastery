import {drawConveyor} from './conveyor'
import { gravity, nonnegative, positive, projectileY, radians, transitionGap } from './physics'
import {cap,control,eq,fmt,metric,plot,pointSeries,preset,rig,round,select,series,source} from './factory'
import {accent,copper,dark,ink,part,gold,iris,light,mint,muted,paper,slate} from './plate'
import type {Plate} from './plate'
import type {Values} from './types'

const ref=(name:string,page:string)=>source('OpenStax University Physics I, '+name,'https://openstax.org/books/university-physics-volume-1/pages/'+page)
const speeds=ref('speed and velocity','3-2-instantaneous-velocity-and-speed')
const route=[control('reverse','Time of reversal','s',1,4,.1),control('out','Outbound speed','m/s',.4,1.5,.05),control('back','Return speed','m/s',.1,1,.05)]
/** Ideal piecewise-constant tray speeds. At a reversal, v is the right-hand value. */
export function conveyor({reverse,out,back}:Values,t:number) {
  nonnegative(t)
  const turn=positive(reverse),elapsed=transitionGap(t,turn)
  const outbound=positive(out)*(elapsed<0?t:turn),returning=positive(back)*Math.max(elapsed,0)
  return {x:transitionGap(outbound,returning),distance:outbound+returning,v:elapsed<0?out:-back,outbound,returning}
}
const station=2.75,catchRadius=.1,lastRelease=4
export function drop(v:Values) {
  const fall=Math.sqrt(2*positive(v.height)/gravity),arrival=nonnegative(v.release)+fall
  const tray=conveyor(v,arrival)
  const miss=tray.x-station
  return {fall,arrival,tray,miss,caught:transitionGap(Math.abs(miss),catchRadius,station)<=0,impactSpeed:fall*gravity}
}

function parcel(p:Plate,x:number,y:number,scale=1) {
  p.at(x,y,0,()=>{
    p.c.scale(scale,scale)
    p.box(-45,-67,90,67,paper,ink,1,3)
    p.circle(0,-33,6,part)
  })
}
function transport(p:Plate,y:number) {p.line(41,y,919,y,ink,3)}
function trackMap(min:number,max:number) {
  const low=Math.floor(Math.min(0,min)), high=Math.ceil(Math.max(1,max)),scale=734/(high-low)
  const X=(x:number)=>108+(x-low)*scale
  return {X,scale,low,high}
}
function ruler(p:Plate,y:number,map:ReturnType<typeof trackMap>) {
  const {X,low,high}=map
  p.line(X(low),y,X(high),y,slate,2)
  const interval=high-low>6?2:1
  for(let i=low*10;i<=high*10;i++) {
    const x=X(i/10)
    p.line(x,y,x,y+(i%10===0?19:i%5===0?13:7),i?muted:gold,2)
    if(i%(10*interval)===0) p.value(fmt(i/10),x,y+40,i?light:gold,25)
  }
  p.text('m',904,y+40,muted,24)
}
function tracks(v:Values,seconds:number,now:number) {
  const peak=conveyor(v,Math.min(seconds,v.reverse)),end=conveyor(v,seconds)
  return plot('Position and path length','Elapsed time','s','Length','m',[
    pointSeries('Position',[[0,0],[Math.min(seconds,v.reverse),peak.x],[seconds,end.x]]),
    pointSeries('Distance',[[0,0],[Math.min(seconds,v.reverse),peak.distance],[seconds,end.distance]])],now)
}
const units=rig({
  id:'01-01',assembly:true,title:'The impossible delivery',
  question:'Watch one parcel cross the bench. Which reading would you trust to place the stop?',
  instruction:'Run the belt at 0.6 m/s, then at half that speed. Which reading agrees with your estimate from speed and elapsed time?',
  controls:[control('speed','Belt speed','m/s',.1,1.2,.1),control('seconds','Run time','s',1,5,.5),select('sensor','Encoder display','Raw count as m','Convert to m','Raw count as mm')],
  defaults:{speed:.6,seconds:3,sensor:0},duration:4,
  presets:[preset('Bad scale',{}),preset('One meter check',{speed:.5,seconds:2,sensor:1}),preset('Read in mm',{sensor:2})],
  assumptions:'The belt runs at constant speed without slipping. The roller encoder starts at zero. Its calibration gives one count per millimeter. The model treats the count as continuous.',
  limit:'A spinning drive roller can advance its encoder while a parcel stays put. Calibration alone cannot correct slip.',
  sign:'The zero mark is the starting parcel center. Rightward travel is positive. One meter contains 1,000 millimeters.',
  sources:[ref('unit conversion','1-3-unit-conversion')],
  formula:eq`\Delta x=v\,\Delta t,\qquad x_{\rm m}=x_{\rm mm}\frac{1\ \rm m}{1000\ \rm mm}`,
  symbols:'v is speed in m/s. Δt is elapsed time in s. Δx is change in position, shown in m and mm. Subscripts denote the source and target units.',
  derive:'Mark a strip of belt one second long. Its length is speed times one second. On the tape, each meter covers 1,000 millimeters. That same strip needs a larger number when you count the smaller divisions.',
  counterexample:'If speed ramps from zero, the final speed times elapsed time overstates travel. Use the area under the speed trace.',
  solve:({speed,seconds,sensor},t)=>{
    const time=seconds*t,x=speed*time,display=sensor===1?x:x*1000
    return {
      metrics:[metric('x','Tape travel','m',x,3),metric('raw','Raw encoder','mm',1000*x,1),metric('display','Panel reading',sensor===2?'mm':'m',display,3),metric('t','Elapsed','s',time)],
      plots:[plot('Tape against clock','Time','s','Distance','m',[series('Tape',0,seconds,a=>a*speed,10)],time)],
      description:`After ${fmt(time)} s the parcel center is ${fmt(x,3)} m right of zero. The display says ${fmt(display,3)} ${sensor===2?'mm':'m'}.`,
      feedback:x===0?'Both instruments read zero at the start. Run the belt and compare them again.':sensor===0?`The encoder counted ${fmt(1000*x,1)} millimeters. Keep that number and change its unit, or divide it by 1,000 to display meters.`:sensor===1?`The panel and tape now agree at ${fmt(x,3)} m. The change is in the display electronics.`:`The same stretch of tape reads ${fmt(x,3)} m or ${fmt(x*1000,1)} mm.`,
      warning:!sensor&&x>0?'The encoder and tape disagree. Check the display unit.':undefined
    }
  },
  paint:(p,{speed,seconds,sensor},t,{baseline})=>{
    const x=speed*seconds*t,map=trackMap(0,speed*seconds),X=map.X
    if(!p.diagram)return drawConveyor(p,{kind:'sensor',...map,x,speed,time:seconds*t,sensor,baseline:baseline?baseline.speed*baseline.seconds*t:undefined})
    p.label('Encoder',51,50,muted,25,'left')
    p.value(fmt(sensor===1?x:x*1000,sensor===1?3:1)+(sensor===2?' mm':' m'),51,99,sensor?mint:copper,43,'left')
    p.label('Tape',904,50,muted,25,'right')
    p.value(round(x,3)+' m',904,99,ink,43,'right')
    transport(p,307)
    if(baseline) {
      const xx=X(baseline.speed*baseline.seconds*t)
      if(xx<=890) p.ghost([[xx-45,301],[xx-45,234],[xx+45,234],[xx+45,301]])
    }
    if(x) p.arrow(X(0),172,X(x),172,'motion')
    p.line(X(0),198,X(0),430,gold,2,[5,8])
    p.shadow(X(x),302,90,14)
    parcel(p,X(x),302,1.22)
    p.line(X(x),299,X(x),433,accent,2.5,[8,7])
    p.path([[X(x)-9,427],[X(x),441],[X(x)+9,427]],accent,1,accent)
    p.value(fmt(speed)+' m/s',480,97,gold,38)
    p.label('Belt',480,50,muted,25)
    ruler(p,445,map)
  }
})

// Cardinal headings land exactly on an encoder axis. A very small
// nonzero projection at a nearby typed angle still belongs in the data.
function projectionText(n:number,digits=3){
  return n!==0&&Math.abs(n)<.5*10**(-digits)?n.toExponential(2):fmt(n,digits)
}
function direction(angle:number){
  const a=radians(angle)
  return {a,u:Math.abs(angle)===90?0:Math.cos(a),v:angle%180===0?0:Math.sin(a)}
}

const vector=rig({
  id:'01-02',title:'The diagonal sorter',
  question:'A gate tracks only eastward motion. Which heading makes a moving parcel look stationary to that gate?',
  instruction:'Turn the heading from 30° through 90° to 150°. Watch the sign of east velocity while the belt keeps moving.',
  controls:[control('angle','Heading from east','°',-180,180,5),control('speed','Belt speed','m/s',.2,2,.1),control('seconds','Time','s',1,4,.5)],
  defaults:{angle:30,speed:1.2,seconds:2},
  presets:[preset('Along the aisle',{angle:0}),preset('North',{angle:90}),preset('Northwest',{angle:150}),preset('Southeast',{angle:-45})],
  assumptions:'Top view of a straight belt at a fixed heading. No slip or rotation during each run. A change of heading starts a different run.',
  limit:'If the belt curves, project each local direction before summing the displacements.',
  sign:'East is positive x, north positive y. Heading θ increases counterclockwise from east. Negative components point west or south.',
  sources:[ref('coordinate systems and vector components','2-2-coordinate-systems-and-components-of-a-vector')],
  formula:eq`v_x=v\cos\theta,\quad v_y=v\sin\theta,\quad |\mathbf v|=\sqrt{v_x^2+v_y^2}`,
  symbols:'v is nonnegative speed in m/s. Components vₓ and vᵧ carry signs. θ is entered in degrees and converted to radians.',
  derive:'Project the arrow onto perpendicular axes. Measured from east, the eastward component uses cosine. The northward component uses sine. Square the two components and add to recover the squared speed.',
  counterexample:'Measuring from north swaps which component is adjacent. Copying the cosine into the east component without checking the angle reference gives the wrong answer.',
  solve:({angle,speed,seconds},t)=>{
    const {u,v}=direction(angle),vx=speed*u,vy=speed*v,s=seconds*t
    return {
      metrics:[metric('vx','East velocity','m/s',vx,3),metric('vy','North velocity','m/s',vy,3),metric('x','East offset','m',vx*s,3),metric('y','North offset','m',vy*s,3)],
      plots:[plot('What the two encoders see','Time','s','Displacement','m',[series('East',0,seconds,a=>vx*a,12),series('North',0,seconds,a=>vy*a,12)],s)],
      description:`Seen from above, the belt runs at ${fmt(angle)}° from east. The parcel has moved ${projectionText(Math.abs(vx*s))} m ${vx<0?'west':'east'} and ${projectionText(Math.abs(vy*s))} m ${vy<0?'south':'north'}.`,
      feedback:vx===0?`The east sensor stays at zero. The parcel moves ${vy>0?'north':'south'} at ${fmt(speed)} m/s.`:vx<0?`The parcel moves west. The east channel reads ${projectionText(vx)} m/s because its positive direction points the other way.`:vy===0?'Point the belt north and watch which sensor picks up the motion.':`The horizontal component is ${projectionText(vx)} m/s. Turn closer to north or south to shorten that leg.`
    }
  },
  paint:(p,{angle,speed,seconds},t,{baseline})=>{
    const {a,u,v}=direction(angle)
    const span=Math.max(.5,2**Math.ceil(Math.log2(seconds*speed))),length=366*speed*seconds/span
    const cx=337,cy=270,x=cx-183*u,y=cy+183*v,X=x+length*t*u,Y=y-length*t*v
    if(!p.diagram) p.at(x,y,-a,()=>{
      p.box(-46,-43,458,86,paper,ink,14)
      for(let k=-25;k<400;k+=27){
        p.box(k,-37,22,74,paper,ink,3)
        for(const dx of [2,4,17])p.line(k+dx,-36,k+dx,36,ink,1)
      }
      p.box(-45,-48,456,14,p.graphite(0,-48,14),slate,2,1)
      p.box(-45,35,456,14,p.graphite(0,35,14),slate,2,1)
      for(const q of [-41,42])for(let k=-30;k<400;k+=70)p.bolt(k,q,5)
      for(const q of [-41,42])p.line(15,q,43,q,accent,4)
    })
    p.line(35,y,592,y,slate,2,[6,8])
    p.line(x,39,x,500,slate,2,[6,8])
    if(baseline) {
      const {u:u0,v:v0}=direction(baseline.angle),L0=366*baseline.speed*baseline.seconds*t/span
      const x0=cx-183*u0,y0=cy+183*v0
      if(L0<=366)p.ghost([[x0,y0],[x0+L0*u0,y0-L0*v0]])
    }
    if(Math.abs(X-x)>.1) p.line(x,y,X,y,mint,4)
    if(Math.abs(Y-y)>.1) p.line(X,y,X,Y,iris,4)
    p.circle(x,y,7,ink,paper)
    if(!p.diagram) p.at(X,Y,-a,()=>{
      p.box(-26,-28,52,56,part,ink,1)
      p.box(-4,-28,8,56,paper,ink,0,1)
    })
    if(t) p.arrow(x,y,X,Y,'motion',5)
    p.text('N',59,36,light,26)
    p.arrow(59,111,59,60,'motion',3)
    p.arrow(59,111,114,111,'motion',3)
    p.text('E',137,111,light,26)
    p.value('EAST  /  x',653,96,mint,25,'left')
    p.value(projectionText(speed*u)+' m/s',653,145,ink,36,'left',275)
    p.value('NORTH  /  y',653,224,iris,25,'left')
    p.value(projectionText(speed*v)+' m/s',653,273,ink,36,'left',275)
    p.label('Speed',653,352,gold,25,'left')
    p.value(fmt(speed)+' m/s',653,401,ink,36,'left')
    p.label('Heading  '+fmt(angle)+'°',653,463,light,24,'left')
    p.value('Δs  '+fmt(length*t*span/366)+' m',653,505,gold,27,'left')
  }
})

const returning=rig({
  id:'01-03',assembly:true,title:'The returning tray',
  question:'The tray passes the same bolt twice. Which counter gives the same reading both times?',
  instruction:'Move the reversal from 3 s to 2 s. Replay the return. Compare distance with displacement when the cycle ends.',
  controls:[...route,control('seconds','Cycle time','s',4,8,.5)],
  defaults:{reverse:3,out:1,back:.5,seconds:5},
  presets:[preset('Out and back',{reverse:2,seconds:6}),preset('Beyond home',{reverse:1,back:1}),preset('No return yet',{reverse:4,seconds:4})],
  assumptions:'The tray follows a straight track without slip. A prescribed instantaneous reversal approximates a very short turnaround. Averages cover the full selected cycle.',
  limit:'A real motor needs time to reverse. The corner in this trace has no finite acceleration, so it cannot tell you the peak motor torque.',
  sign:'Right of the starting point is positive. Speeds are magnitudes. The return velocity is negative, with the post-turn value shown at the switch.',
  sources:[ref('position and displacement','3-1-position-displacement-and-average-velocity'),speeds],
  formula:eq`\Delta x=v_o t_o-v_r t_r,\quad s=v_o t_o+v_r t_r`,
  symbols:'vₒ and vᵣ are positive speeds in m/s for outward and return legs. tₒ and tᵣ are their durations in s. Displacement Δx and distance s are in m.',
  derive:'Lay the two directed legs end to end. Their overlap cancels in displacement. For distance, unfold them first. Divide each total by the same elapsed time to obtain average velocity and average speed.',
  counterexample:'A complete out-and-back trip has zero average velocity even though every moving second adds to the trip counter.',
  solve:(v,t)=>{
    const s=t*v.seconds,r=conveyor(v,s),last=conveyor(v,v.seconds)
    return {
      metrics:[metric('x','Displacement','m',r.x),metric('distance','Distance','m',r.distance),metric('velocity','Velocity now','m/s',r.v),metric('avgV','Cycle mean velocity','m/s',last.x/v.seconds,3),metric('avgS','Cycle mean speed','m/s',last.distance/v.seconds,3)],
      plots:[tracks(v,v.seconds,s),plot('Sign at the reversal','Elapsed time','s','Velocity','m/s',[pointSeries('Velocity',[[0,v.out],[v.reverse,v.out],[v.reverse,-v.back],[v.seconds,-v.back]])],s)],
      description:`At ${fmt(s)} seconds the tray is at ${fmt(r.x)} m and has traveled ${fmt(r.distance)} m. It moves ${r.v>0?'right':'left'} at ${fmt(Math.abs(r.v))} m/s.`,
      feedback:v.seconds===v.reverse?'The record ends at the turn. Extend the cycle to include some return travel.':
        r.returning<=0?'So far the two counters agree. Watch the first part of the return.':
        r.x===0?`The tray reached home. Its mean velocity so far is zero, even after ${fmt(r.distance)} m of travel.`:`On the way back, each meter adds one to distance and subtracts one from displacement. The readings now differ by ${fmt(2*r.returning)} m.`
    }
  },
  paint:(p,v,t,{baseline})=>{
    const r=conveyor(v,t*v.seconds),end=conveyor(v,v.seconds),map=trackMap(end.x,end.outbound),X=map.X
    if(!p.diagram)return drawConveyor(p,{kind:'reversal',...map,x:r.x,time:t*v.seconds,path:r.distance,turn:end.outbound,velocity:r.v,baseline:baseline?conveyor(baseline,t*baseline.seconds).x:undefined})
    p.label('Displacement',57,51,muted,25,'left')
    p.value(fmt(r.x)+' m',57,99,mint,42,'left')
    p.label('Distance',897,51,muted,25,'right')
    p.value(fmt(r.distance)+' m',897,99,gold,42,'right')
    p.tag(fmt(t*v.seconds)+' s',480,70,light)
    transport(p,302)
    ruler(p,444,map)
    if(baseline) {
      const xp=X(conveyor(baseline,t*baseline.seconds).x)
      if(xp>=40&&xp<=919)p.ghost([[xp,210],[xp,440]])
    }
    p.arrow(X(0),158,X(r.outbound),158,'motion')
    if(r.returning) p.arrow(X(r.outbound),198,X(r.x),198,'motion')
    p.line(X(end.outbound),143,X(end.outbound),297,light,2,[4,7])
    p.shadow(X(r.x),297,82,13)
    p.box(X(r.x)-60,272,120,26,paper,ink,2)
    p.line(X(r.x)-59,275,X(r.x)+59,275,light,1)
    p.box(X(r.x)-11,280,22,9,accent,undefined,2)
    for (const dx of [-48,48])p.bolt(X(r.x)+dx,285,7)
    parcel(p,X(r.x),270,.72)
    p.line(X(r.x),296,X(r.x),441,accent,2.5,[6,7])
    if(r.x) p.line(X(0),427,X(r.x),427,mint,4)
  }
})

/** During the return, x decreases. A release in [0,4] can meet the tray
 * after the turn only if the turn clears the near edge and the last possible
 * arrival reaches the far edge. Here even the longest fall ends before the
 * earliest reversal when released at zero. */
function catchFeedback(v:Values,r:ReturnType<typeof drop>) {
  const near=transitionGap(v.out*v.reverse,station-catchRadius)
  if(near<=0) return (near===0?'The tray just touches the window at the turn.':'The tray turns before reaching the window.')+
    ' A return catch needs more outward travel. Try 1 m/s out for 3 s and 0.5 m/s back.'
  const last=conveyor(v,lastRelease+r.fall)
  if(transitionGap(last.x,station+catchRadius)>0)
    return `Even a ${lastRelease} s release lands before the returning tray reaches 2.85 m. To bring the return forward, try 1 m/s out for 3 s and 0.5 m/s back.`
  const after=transitionGap(r.arrival,v.reverse)
  if(after<=0) return (after===0?'Arrival coincides with the turn.':r.caught?'Aligned on the outbound leg.':'The parcel arrives before the turn.')+
    ' Choose a meeting time after the reversal. Subtract the flight time to set the release.'
  if(!r.caught) return r.miss>0?
    'The tray is returning from the right. A later release gives it more time to reach the chute.':
    'The returning tray has already passed the chute. Release earlier.'
  return !v.sensor?'Aligned on the return. The selected channel keeps counting forward after reversal. Can it report position?':
    'Aligned on the return. The signed encoder follows the tray back toward the chute.'
}
const catchRig=rig({
  id:'01-04',assembly:true,title:'Catch it on the way back',
  question:'The tray is returning to the chute. When should you release the parcel so they meet?',
  instruction:'Try releasing at 3.50 s and at 3.00 s. Check tray error when the parcel reaches the catch plane. The chute stays at 2.75 m.',
  controls:[control('release','Gate release','s',0,lastRelease,.05),control('height','Drop height','m',.25,2.5,.00125),...route,
    select('sensor','Position channel','Path counter','Signed encoder')],
  defaults:{reverse:3,out:1,back:.5,release:3,height:1.22625,sensor:0},duration:5,
  presets:[preset('Released late',{release:3.5}),preset('Released early',{release:2}),preset('High chute',{height:2,sensor:1})],
  assumptions:'Release from rest at x = 2.75 m, g = 9.81 m/s². Ignore drag. Drop height is the gap from parcel bottom to tray plane. First arrival ends the run. The ideal reversal is instantaneous. Drop height and belt distance use separate drawing scales.',
  limit:'Drag changes flight time. A real catch also depends on relative speed, tray shape and rebound. The displayed tolerance tests only alignment.',
  sign:'Height is positive upward. A positive miss means the tray center is right of the chute. Position starts at zero. Contact is aligned within ±0.10 m.',
  sources:[ref('free fall','3-5-free-fall'),speeds],
  formula:eq`y=h-\tfrac12 g(t-t_r)^2,\qquad t_{\rm hit}=t_r+\sqrt{2h/g}`,
  symbols:'h and y are heights in m. tᵣ is release time in s. g is positive gravitational acceleration magnitude in m/s². The height equation starts at release.',
  derive:'The parcel starts at rest. Its downward speed grows steadily to g times flight time, so its mean speed is half that. Multiply by flight time for the drop distance. Solve for the positive time and add the gate delay.',
  counterexample:'A package pushed downward leaves with initial velocity. Its velocity plot is a trapezoid, so the from-rest drop time is too long.',
  solve:(v,t)=>{
    const r=drop(v),s=t*r.arrival,a=conveyor(v,s),flight=Math.max(0,s-v.release)
    const y=t===1?0:Math.max(0,projectileY(v.height,0,flight))
    // Distinguish a close approach to the center or window edge from exact contact.
    const margin=transitionGap(Math.abs(r.miss),catchRadius,station)
    const offset=transitionGap(r.miss,0,station)
    const nearest=Math.min(Math.abs(margin),Math.abs(offset))
    const precision=nearest>0&&nearest<.0005?Math.min(6,Math.ceil(-Math.log10(nearest))):3
    const alignment=offset===0?'centered on the target':Math.abs(offset)<.0000005?
      'within 0.001 mm of center':fmt(Math.abs(offset),precision)+' m '+(offset<0?'left':'right')+' of the target'
    const status=r.caught?'Within the ±0.10 m window.':
      margin<.0000005?'Outside the window by less than 0.001 mm.':'Outside the window.'
    return {
      metrics:[metric('miss','Tray error at arrival','m',r.miss,precision),metric('arrival','Arrival time','s',r.arrival,3),metric('fall','Flight time','s',r.fall,3),metric('speed','Impact speed','m/s',r.impactSpeed,3),metric('x','Tray now','m',a.x,3),metric('reading','Sensor now','m',v.sensor?a.x:a.distance,3),metric('gap','Current drop gap','m',y,3)],
      plots:[tracks(v,r.arrival,s),plot('Parcel trajectory','Cycle time','s','Gap','m',[series('Height',0,r.arrival,z=>z===r.arrival?0:Math.max(0,projectileY(v.height,0,Math.max(0,z-v.release))),64)],s)],
      description:`At ${fmt(s,3)} s the tray is at ${fmt(a.x,precision)} m. The parcel is ${fmt(y,3)} m above the catch plane. At arrival the tray is ${alignment}. ${status}`,
      feedback:catchFeedback(v,r),
      warning:!v.sensor&&a.returning>0?'The position channel is displaying path length.':undefined
    }
  },
  paint:(p,v,t,{baseline})=>{
    const d=drop(v),s=d.arrival*t,a=conveyor(v,s),map=trackMap(d.tray.x,Math.max(station+.25,d.tray.outbound)),X=map.X
    const x=X(a.x),target=X(station),y=353,f=Math.max(0,s-v.release),gap=Math.max(0,projectileY(v.height,0,f)),r=.1*map.scale
    if(!p.diagram)return drawConveyor(p,{kind:'gate',...map,x:a.x,time:s,path:a.distance,target:station,sensor:v.sensor,gap,height:v.height,released:s>=v.release,aligned:d.caught,finished:t===1,flight:f,baseline:baseline?conveyor(baseline,drop(baseline).arrival*t).x:undefined})
    transport(p,y+19)
    ruler(p,465,map)
    p.line(target,65,target,445,gold,2,[6,7])
    p.line(target-r,y,target+r,y,gold,6)
    if(baseline) {
      const xb=X(conveyor(baseline,drop(baseline).arrival*t).x)
      if(xb>26&&xb<930)p.ghost([[xb-30,y-8],[xb+30,y-8]])
    }
    p.box(x-r-7,y,2*r+14,18,paper,ink,2)
    p.line(x-r,y,x+r,y,accent,5)
    p.line(x,y+14,x,465,accent,2.5,[6,7])
    const gate=y-v.height*74
    {
      p.box(target-56,gate-80,12,86,p.steel(target-56,0,12,true),dark)
      p.box(target+45,gate-80,12,86,p.steel(target+45,0,12,true),dark)
      p.box(target-67,gate-89,134,18,p.graphite(0,gate-89,18),slate,3,1)
      for(const dx of [-52,52])p.bolt(target+dx,gate-80,6)
      p.box(target-21,gate-83,42,6,accent,undefined,1)
    }
    const opening=cap(f*13)
    for(const k of [-1,1])p.line(target+k*48,gate,target+k*(6+42*opening),gate,copper,6)
    parcel(p,target,y-74*gap,.68)
    if(s>=v.release&&t<1)p.arrow(target+76,y-74*gap-55,target+76,y-74*gap+4,'load',4)
    p.label('Position channel',46,44,muted,25,'left',280)
    p.value(fmt(v.sensor?a.x:a.distance,3)+' m',46,87,v.sensor?mint:copper,37,'left')
    p.label('Clock',46,161,muted,25,'left')
    p.value(fmt(s,3)+' s',46,204,ink,37,'left')
    p.tag(t===1?(d.caught?'Aligned':'Missed'):s<v.release?'Gate closed':'In flight',163,280,t===1?(d.caught?mint:copper):light)
    p.value('CHUTE  2.75 m',target,36,accent,25,'center',210)
  },
  challenge:{
    title:'The return pickup',
    brief:'Use a 1.22625 m drop. Belt speeds are 1.00 m/s out and 0.50 m/s back, reversing at 3 s. Catch within ±0.10 m of the chute after reversal. Correct the position channel.',
    twist:'Raise the chute to 2.00 m. Keep the belt cycle and catch on the return again. Verify the channel still reads signed position.',
    answer:{release:3,sensor:1},alternate:{height:2,release:2.85,sensor:1},
    review:'The tray crosses 2.75 m again at 3.50 s. A 0.50 s flight calls for release at 3.00 s. With the higher chute, flight takes 0.639 s and release near 2.86 s still works. After reversal the path counter rises as position falls. I would check release delay against the ±0.10 m window.',
    tradeoff:'Opening the gate at 2.95 s puts the returning tray 25 mm to the right of the chute at contact. That leaves room for a late release. With the higher chute, a 2.90 s release puts the tray about 19 mm to the left. A further delay increases that miss.',
    check:(v,twist)=>{
      if(v.height!==(twist?2:1.22625)||v.reverse!==3||v.out!==1||v.back!==.5)
        return {pass:false,reason:`Restore a ${twist?'2.00':'1.22625'} m drop and a reversal at 3 s with speeds 1.00 and 0.50 m/s.`}
      const d=drop(v)
      if(transitionGap(d.arrival,v.reverse)<=0)return {pass:false,reason:'Arrival must follow the turn. Let the tray start back toward the chute.'}
      if(!d.caught)return {pass:false,reason:d.miss<0?'Late. The tray has already returned past the chute.':'Early. The tray has yet to return to the chute.'}
      if(!v.sensor)return {pass:false,reason:'The alignment passes. Choose a position channel whose reading falls during the return.'}
      return {pass:true,reason:`The centers differ by ${fmt(Math.abs(d.miss),3)} m on the return. The signed encoder agrees with the ruler.`}
    }
  }
})
export default [units,vector,returning,catchRig]
