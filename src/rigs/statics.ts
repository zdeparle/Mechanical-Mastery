import {overhangDrawing,stageDrawing,trussDrawing,wrenchDrawing} from './stand'
import { nonnegative, positive, radians, range, reactions, torque, transitionGap } from './physics'
import { control, eq, fmt, metric, plot, level, eventGrid, pointSeries, preset, rig, select, series, source } from './factory'
import { accent,copper,dark,ink,iris,light,mint,muted,paper,slate,tau } from './plate'
import type { Values } from './types'

const reference=(label:string,path:string)=>source('Engineering Statics, '+label,'https://engineeringstatics.org/'+path+'.html')
const equilibrium=reference('planar rigid body equilibrium','Chapter_05-2d-rigid-body-equilibrium')

const wrench=rig({
  id:'04-01',title:'Where the pull acts',
  question:'You have one hand on the end of the wrench. Which direction gives the most turning effect for the same pull?',
  instruction:'Compare pulls at 30° and 150°. In the diagram, measure the shortest distance from the pivot to the line through the force arrow.',
  controls:[control('angle','Pull above handle','°',-90,180,1),control('force','Pull magnitude','N',0,150,5),control('length','Handle length','m',.15,.4,.01),control('couple','Added couple','N·m',-20,20,1)],
  defaults:{angle:30,force:100,length:.3,couple:0},duration:3,
  presets:[preset('Oblique pull',{}),preset('Same moment',{angle:150}),preset('Through pivot',{angle:0}),preset('Cancel with a couple',{couple:-15})],
  assumptions:'Rigid horizontal handle extending right from a restrained socket. Static applied moment about that socket. Playback ramps the pull to its setting, leaving any added couple fixed.',
  limit:'If the grip slides, the application point changes. A pull out of the plane requires a vector moment and an axis projection.',
  sign:'Measure θ counterclockwise from the rightward handle. A counterclockwise moment is positive. The curved arrow shows the net applied moment. The restrained socket supplies the opposite moment.',
  sources:[reference('moment of force','moment-of-force'),reference('couples','Chapter_04-couples')],
  formula:eq`M_O=L F\sin\theta+C,\qquad d_\perp=L|\sin\theta|`,
  symbols:'L and the shortest lever arm d⊥ are in m. F is the pull in N. C is an applied couple in N·m. θ is in degrees on the dial.',
  derive:'Split the pull into components along and across the handle. The first component passes through O. Only the second turns the socket. Equivalently, move along the line of pull to the point nearest O and use that distance with the full force.',
  counterexample:'A free couple has the same moment wherever it is applied. Moving an isolated force generally changes its moment.',
  solve:({angle,force,length,couple},t)=>{
    const f=force*t,m=torque(length,f,angle),M=transitionGap(m,-couple)
    const s=angle===180?0:Math.sin(radians(angle)),d=Math.abs(s)*length,normal=Math.abs(angle)===90
    return {
      metrics:[metric('M','Applied moment','N·m',M),metric('arm','Shortest arm','m',d,3),metric('perpendicular','Across handle','N',s*f),metric('parallel','Along handle','N',normal?0:f*Math.cos(radians(angle))),metric('pull','Pull moment','N·m',m)],
      plots:[plot('Signed moment through a sweep','Pull angle','°','Moment','N·m',[series('Pull',-90,180,a=>torque(length,f,a),54),...(couple?[series('With couple',-90,180,a=>torque(length,f,a)+couple,54)]:[])],angle)],
      description:`The pull at the right-hand end of a ${fmt(length)} m horizontal handle makes an angle of ${fmt(angle)}°. Its perpendicular component is ${fmt(f*s)} N. The combined moment is ${fmt(M)} N·m.`,
      feedback:m===0?'The pull contributes zero moment. Change the pull or turn it away from the handle and watch the shortest arm.':M===0?'The two turning effects cancel. The force still needs a reaction at the socket.':normal?'At a right angle the entire pull turns the handle. This is the largest possible pull moment magnitude at this length.':`Use ${fmt(d,3)} m with the full pull, or ${fmt(f*s)} N with the full handle. ${angle>90?'The horizontal force reversed, but the turning direction did not.':'Check the turning direction before adding the couple.'}`
    }
  },
  paint:(p,v,t,{baseline})=>{
    const {angle,force,length,couple}=v,a=radians(angle),u=Math.cos(a),s=Math.sin(a)
    const O=161,y=265,L=1100*length,x=O+L,dx=x-L*u*u,dy=y+L*u*s,f=force*t,d=length*Math.abs(s),M=torque(length,f,angle)+couple
    const len=132*f/150,tipX=x+len*u,tipY=y-len*s

    if(!p.diagram)wrenchDrawing(p,O,y,x)
    else {
      p.line(O,y,x,y,ink,6)
      p.circle(O,y,12,paper,ink,3)
      p.circle(x,y,7,paper,ink)
    }
    if(baseline){
      const baseLen=132*t*baseline.force/150,baseX=O+1100*baseline.length,aa=radians(baseline.angle)
      p.ghost([[baseX,y],[baseX+baseLen*Math.cos(aa),y-baseLen*Math.sin(aa)]])
    }
    if(p.diagram) {
      p.line(x,y,x,y-len*s,mint,4,[6,7])
      p.line(x,y-len*s,tipX,tipY,mint,3,[6,7])
      if(d>1e-5) {
        // Orthogonal projection of O onto the infinite force line.
        p.line(O,y,dx,dy,accent,4)
        if(d>.025)p.at(dx,dy,-a,()=>{
          const back=s>0?-16:16
          p.path([[0,back],[16,back],[16,0]],accent,2)
        })
        p.circle(dx,dy,5,accent,dark)
      }
      p.line(dx-25*u,dy+25*s,x+25*u,y-25*s,copper,2,[9,6])
    }
    if(f)p.arrow(x,y,tipX,tipY,'load')
    if(couple)p.spin(O,y,76,.2,.2-Math.sign(couple)*4.7,'load',4)
    if(Math.abs(M)>.0001)p.spin(O,y,96,Math.PI*.48,Math.PI*.48-Math.sign(M)*3.35,'internal',4)
    p.dim(O,469,x,469,fmt(length,3)+' m')
    p.value('O',O,384,light,27)
    p.value(fmt(f)+' N   /   '+fmt(angle)+'°',59,50,copper,30,'left')
    p.label('Moment',746,116,iris,24,'left')
    p.value(fmt(M)+' N·m',746,162,ink,33,'left',204)
    p.label('Arm',746,252,accent,24,'left')
    p.value(fmt(d,3)+' m',746,299,ink,33,'left',202)
    p.label('Couple',746,389,copper,24,'left')
    p.value(fmt(couple)+' N·m',746,436,ink,33,'left',204)
  }
})

/** A point load on an overhanging member can require uplift at an anchored support. */
const feet=rig({
  id:'04-02',assembly:true,title:'The overhanging light',
  question:'Slide the stage light past the roller. Which support now needs a hold-down?',
  instruction:'Move the lamp along the 6 m track until it is over the roller. Advance it a little farther. What happens to the sign of the pin reaction?',
  controls:[control('position','Lamp position','m',0,6,.1),control('load','Lamp weight','N',100,900,25),control('span','Support spacing','m',2,6,.1)],
  defaults:{position:3,load:600,span:4},duration:5,
  presets:[preset('Top of roller',{position:4}),preset('Overhang',{position:5}),preset('Centered',{position:3,span:6})],
  assumptions:'Weightless horizontal 6 m member with a floor-anchored pin at x = 0 and an upward-only roller at L. The pin can pull down. One slow vertical point load. Horizontal reaction is zero.',
  limit:'A loose foot cannot pull down. If the pin reaction goes negative, removing its anchor would let that end lift.',
  sign:'Upward support reactions are positive. Position x is measured right from the pin. Counterclockwise moments are positive.',
  sources:[equilibrium,reference('supports and free-body diagrams','Chapter_05-free-body-diagrams')],
  formula:eq`R_B=\frac{Px}{L},\qquad R_A=P-R_B`,
  symbols:'Downward load P and upward reactions Rₐ and Rᵦ are in N. x is distance from the pin in m. L is support spacing, which can be shorter than the track.',
  derive:'Take moments about the pin. Its unknown reaction now has no arm. The roller must balance the load moment, so moving the load past B calls for a roller force greater than the weight. Vertical equilibrium supplies the sign at A.',
  counterexample:'Add another roller under the track and there are three vertical reactions. Two equilibrium equations cannot split them. You also need the support heights and how the track deforms.',
  solve:({position,load,span},t)=>{
    const x=transitionGap(position*t,span)===0?span:position*t
    const {left,right}=reactions(load,span,x)
    const roller=eventGrid(0,6,30,span,'Roller position')
    const pinForce=Math.abs(left)<.005?Math.abs(left).toExponential(3):fmt(Math.abs(left))
    return {
      metrics:[metric('left','Pin A','N',left),metric('right','Roller B','N',right),metric('position','Lamp now','m',x),metric('moment','Lamp about A','N·m',-load*x,1)],
      plots:[{...plot('Support loads along the track','Lamp x','m','Reaction','N',[
        roller.trace('Pin A',u=>reactions(load,span,u).left),
        roller.trace('Roller B',u=>reactions(load,span,u).right)
      ],x),landmark:roller.landmark}],
      description:`The ${fmt(load)} N lamp is at ${fmt(x,7)} m. ${left===0?'The pin is unloaded.':'The pin supplies '+pinForce+' N '+(left<0?'downward':'upward')+'.'} The roller carries ${fmt(right)} N.`,
      feedback:left<0?'The lamp would lift the left end. The anchor at A pulls that end down to hold the rail level.':left===0?'The entire load line passes through B. A is unloaded.':'Shift the lamp toward the roller. The longer moment arm about A requires more upward force at B.',
      warning:left<0?'A downward reaction requires a real anchor at A.':undefined
    }
  },
  paint:(p,{position,load,span},t,{baseline})=>{
    const X=(z:number)=>98+126*z,x=position*t,lamp=X(x),B=X(span),{left,right}=reactions(load,span,x)

    if(!p.diagram)return overhangDrawing(p,{position,load,span},x,left,right)
    if(baseline)p.ghost([[X(baseline.position*t),51],[X(baseline.position*t),197]])
    p.line(98,207,854,207,light,7)
    p.circle(98,207,8,paper,ink,3)
    p.circle(B,207,8,paper,ink,3)
    p.value(fmt(load)+' N',lamp,30,copper,28)
    p.arrow(lamp,53,lamp,194,'load')
    for(const [a,f,name] of [[98,left,'A'],[B,right,'B']] as const){
      const start=217
      const len=35+85*Math.abs(f)/Math.max(load,right)
      if(Math.abs(f)>1e-6)p.arrow(a,f>0?start+len:start,a,f>0?start:start+len,'reaction')
      p.value(name+'  '+fmt(f,1)+' N',a===98?a-54:a,a===98?436:438,mint,28,a===98?'left':'center',217)
    }
    p.dim(98,500,B,500,fmt(span)+' m')
    if(span<5.05)p.dim(B,500,854,500,fmt(6-span)+' m',muted)
  }
})

export function triangle(load:number,span:number,height:number) {
  const angle=Math.atan2(positive(height),positive(span)/2)
  const chord=nonnegative(load)/(2*Math.tan(angle)),rafter=-load/(2*Math.sin(angle))
  return {angle,chord,rafter}
}
const truss=rig({
  id:'04-03',assembly:true,title:'A shallow roof under load',
  question:'Each foot carries half the lamp weight. Can either sloping bar carry more than the full weight?',
  instruction:'Lower the apex from 2.0 to 0.5 m. Compare the force in each sloping bar with the reaction at each foot. Which reading stays fixed?',
  controls:[control('height','Apex rise','m',.5,2.5,.1),control('span','Base span','m',2,6,.1),control('load','Apex weight','N',100,1000,25)],
  defaults:{height:1,span:4,load:600},duration:3,
  presets:[preset('Flat canopy',{height:.5}),preset('45° rafters',{height:2}),preset('Wide stage',{span:6})],
  assumptions:'A pin and a roller support a symmetric, three-bar, pin-jointed triangle. Each straight, weightless bar carries only two end forces. A vertical load ramps up at the top joint.',
  limit:'Mid-member loading, rigid joints or self-weight create bending. Compression capacity requires a separate stability check.',
  sign:'Axial force is positive in tension and negative in compression. θ is each rafter’s angle above the horizontal tie. Diagram arrows along bars show forces on the pins.',
  sources:[reference('method of joints','method-of-joints'),reference('simple trusses','Chapter_06-trusses')],
  formula:eq`\tan\theta=\frac{2h}{L},\qquad N_r=-\frac{P}{2\sin\theta},\quad N_t=\frac{P}{2\tan\theta}`,
  symbols:'h is rise and L span, both in m. P is the downward load in N. Nᵣ is the axial force in one rafter and Nₜ in the bottom tie, in N.',
  derive:'Isolate the top pin. Two equal rafter forces must point up toward it and share the vertical load. Their small vertical projections require larger axial forces as the roof flattens. At each foot the tie cancels the horizontal projection.',
  counterexample:'A horizontal pair of perfectly axial rafters has no vertical component. The limiting flat triangle is a mechanism, so this relationship diverges.',
  solve:({height,span,load},t)=>{
    const f=load*t,{rafter,chord,angle}=triangle(f,span,height)
    const excess=transitionGap(-rafter,f)
    return {
      metrics:[metric('rafter','Each rafter','N',rafter,1),metric('chord','Tie','N',chord,1),metric('support','Each foot','N',f/2,1),metric('angle','Rafter angle','°',angle*360/tau,1)],
      plots:[plot('Axial load as the roof rises','Rise','m','Axial force','N',[series('Rafter',.5,2.5,h=>triangle(f,span,h).rafter),series('Tie',.5,2.5,h=>triangle(f,span,h).chord)],height)],
      description:`Each foot pushes up with ${fmt(f/2)} N. Each sloping bar is compressed by ${fmt(-rafter,1)} N and the horizontal tie is pulled by ${fmt(chord,1)} N.`,
      feedback:f===0?'Start the loading sequence. The unloaded bars have zero force.':excess===0?'Each rafter is at 30°. Half its compressive force acts vertically, so its magnitude equals the entire roof load.':excess>0?'Each compressed bar now carries more than the entire roof load. Its vertical share is still only half.':'Each foot takes half the vertical load. The bottom tie prevents the inclined members from spreading the feet apart.'
    }
  },
  paint:(p,{height,span,load},t,{baseline})=>{
    const scale=Math.min(700/Math.max(span,baseline?.span??span),242/Math.max(height,baseline?.height??height)),y=365,x=480,half=span*scale/2,top=y-height*scale
    const f=load*t,{rafter,chord}=triangle(f,span,height)

    if(!p.diagram)return trussDrawing(p,{height,span,load},f,rafter,chord)
    if(baseline) p.ghost([[x-baseline.span*scale/2,y],[x,y-baseline.height*scale],[x+baseline.span*scale/2,y]])
    p.line(x-half,y,x+half,y,ink,5)
    for (const k of [-1,1]) {
      const a=x+k*half
      p.line(a,y,x,top,ink,5)
      if(f){
        p.arrow(a-k*half*.31,y-(y-top)*.31,a-k*half*.05,y-(y-top)*.05,'internal',4)
        p.arrow(a-k*half*.69,y-(y-top)*.69,x+k*half*.05,top+(y-top)*.05,'internal',4)
        p.arrow(a-k*half*.08,y,a-k*half*.4,y,'internal',4)
        p.arrow(a,477,a,381,'reaction',4)
      }
      p.circle(a,y,10,paper,ink,3)
      p.value(fmt(f/2)+' N',a,505,mint,27)
    }
    p.circle(x,top,9,paper,ink,3)
    p.value(fmt(f)+' N',x,top-100,copper,26)
    if(f) p.arrow(x,top-78,x,top-29,'load',5)
    p.tag('Tie   +'+fmt(chord,1)+' N',480,417,iris,27)
    p.label('Each rafter',45,38,muted,24,'left')
    p.value(fmt(rafter,1)+' N',45,82,iris,32,'left')
    p.label('Rise',915,38,muted,24,'right')
    p.value(fmt(height)+' m',915,82,accent,32,'right')
  }
})

/** Static contact ends at the first of friction saturation or lift-off. No extrapolation. */
export function stage(v:Values,t=1) {
  range(t);range(v.position,0,4);positive(v.height);nonnegative(v.push);nonnegative(v.mu)
  const total=200+nonnegative(v.load)
  const slide=v.mu*total,tip=(400+v.load*(4-v.position))/v.height
  const first=Math.min(tip,slide),requested=t*v.push
  const gap=transitionGap(slide,tip),mode=gap===0?2:gap<0?0:1
  const onset=transitionGap(requested,first)>=0,force=onset?first:requested
  const left=onset&&mode!==0?0:Math.max(0,(400+v.load*(4-v.position)-v.height*force)/4)
  return {slide,tip,first,force,left,right:total-left,mode,onset}
}
const outcomes=['Sliding','Left foot lift','Simultaneous onset']
function stageFeedback(v:Values,r:ReturnType<typeof stage>) {
  if(!r.onset){
    if(!v.prediction)return 'Predict which comes first. Compare the force needed for sliding with the force that brings the left support reading to zero.'
    if(v.prediction!==r.mode+1){
      if(v.prediction===1)return 'For sliding alone to come first, the left foot must still carry load when the grip runs out. Compare the slip threshold with the push needed to unload the foot.'
      if(v.prediction===2)return 'At lift, the left foot carries no load. Check whether the floor can supply that much horizontal force with some grip still to spare.'
      return 'For both to start together, one push must use all the available grip and bring the left normal to zero. Compare the two force thresholds.'
    }
  }
  if(r.mode===2)
    return 'Both limits coincide at '+fmt(r.first,4)+' N. The left normal reaches zero just as friction reaches its limit. Move the lamp one step and compare again.'
  if(r.mode===0)
    return 'Friction runs out while the left foot still carries load. '+(v.position<4?
      'Move the lamp right to reduce the tipping threshold.':
      v.height<3?'The lamp is over the right foot. Raise the push point to reduce the lift threshold.':
      'The lamp is over the right foot. Would more grip change which limit comes first?')
  return 'The left foot unloads while friction capacity remains. Increase the distance from the lamp to the right foot.'
}
// Keep genuinely different thresholds legible without changing a verdict.
// If the gap is below the table precision, give its signed value separately.
function stagePlaces(x:number){
  return x===0?2:Math.min(8,Math.max(2,Math.ceil(-Math.log10(Math.abs(x)))+1))
}
const tipping=rig({
  id:'04-04',assembly:true,title:'The edge of the stage',
  question:'Move a spotlight right and push the stand to the right. Will it slide before the left foot lifts?',
  instruction:'Move the lamp from 3.00 to 3.80 m from the left. Compare the slip and lift thresholds. Which event would occur first at each position?',
  controls:[control('position','Lamp from left','m',0,4,.05),control('push','Commanded push','N',0,650,10),control('mu','Static friction μ','',.15,.85,.05),control('height','Push height','m',1,3,.1),control('load','Lamp weight','N',200,1200,25),select('prediction','First limit as push rises','Make a prediction',...outcomes)],
  defaults:{position:3,push:100,mu:.4,height:2,load:600,prediction:0},
  presets:[preset('Full push',{push:500}),preset('Far edge',{position:4,push:400}),preset('Equal limits',{position:3.6,push:500}),preset('Smooth floor',{mu:.15,push:300})],
  assumptions:'Treat the braced stage as one rigid body. The two feet sit 4 m apart on the same surface. The floor can push up but cannot hold a foot down. Frame weight 200 N at midspan. A vertical load travels on the deck. The rightward force acts at deck height.',
  limit:'The model stops when motion is about to begin. It cannot predict how far the stand slides. Anchors and unequal friction change the limits.',
  sign:'From the left foot, x increases rightward. Upward foot normals are positive. The applied push makes a clockwise moment. Total friction opposes it. The elevation uses a compressed vertical scale.',
  sources:[reference('slipping versus tipping','Chapter_09-slipping-vs--tipping'),equilibrium],
  formula:eq`F_{\rm slip}=\mu(W+P),\quad F_{\rm tip}=\frac{WL/2+P(L-x)}{h}`,
  symbols:'W is frame weight and P lamp weight in N. L = 4 m. x is load position and h is push height in m. μ is the dimensionless static friction coefficient. Both thresholds are forces in N.',
  derive:'At sliding, available friction is μ times the total normal force. At tipping, the left normal reaches zero. Taking moments about the right foot then leaves only the two stabilizing weights and the push. The lower threshold is reached first.',
  counterexample:'Increasing grip can stop sliding and leave tipping as the first failure. Moving the lamp toward the right foot shortens its stabilizing arm even though the total weight is unchanged.',
  solve:(v,t)=>{
    const r=stage(v,t),label=outcomes[r.mode]
    const gap=transitionGap(r.slide,r.tip),places=stagePlaces(gap)
    const digits=Math.max(places,stagePlaces(r.first-r.force))
    const close=gap!==0&&fmt(r.slide,places)===fmt(r.tip,places)
      ?' Slip threshold minus lift threshold is '+gap.toExponential(3)+' N.':''
    const left=fmt(r.left,stagePlaces(r.left))
    const measuredLeft=r.left>0&&left==='0'?r.left.toExponential(3):left
    const status=r.onset?label+' at this push.':v.prediction===r.mode+1?
      label+' at '+fmt(r.first,places)+' N would set the limit.':'Both feet still carry load.'
    // Balance the moments about the right foot at the slip force.
    const station=transitionGap(400+4*v.load,v.height*r.slide)/v.load
    const tie=eventGrid(0,4,20,transitionGap(station,4)===0?4:station,'Equal limits')
    return {
      metrics:[metric('left','Left normal','N',r.left,stagePlaces(r.left)),metric('right','Right normal','N',r.right),metric('force','Push reached','N',r.force,digits),metric('slide','Slip threshold','N',r.slide,places),metric('tip','Lift threshold','N',r.tip,places)],
      plots:[{...plot('Competing limits','Lamp position','m','Push','N',[
        level('Slip',r.slide),tie.trace('Lift',x=>stage({...v,position:x}).tip),level('Command',t*v.push)
      ],v.position),landmark:tie.landmark}],
      description:`Lamp at ${fmt(v.position,8)} m. A rightward push of ${fmt(r.force,digits)} N leaves ${measuredLeft} N on the left and ${fmt(r.right)} N on the right. ${status}${close}`,
      feedback:stageFeedback(v,r),
      warning:r.onset?`${label} at ${fmt(r.first,places)} N. Replay stops here, before any post-limit motion.`:undefined
    }
  },
  paint:(p,v,t,{baseline})=>{
    const r=stage(v,t),A=185,B=847,D=(B-A)/4,y=365,top=y-v.height*75,x=A+D*v.position

    if(!p.diagram)return stageDrawing(p,v,r,outcomes[r.mode])
    if(baseline)p.ghost([[A+baseline.position*D,top-86],[A+baseline.position*D,top-15]])
    p.box(A,top,B-A,y-top,paper,ink,2,4)
    p.value(fmt(v.load)+' N',x,top-110,copper,27)
    p.arrow(x,top-86,x,top-4,'load',4)
    p.line(A-80,y+23,B+64,y+23,slate,2)
    const center=(top+y)/2
    p.tag('200 N',596,center,copper,25)
    p.arrow(516,center-18,516,center+21,'load',4)
    if (r.force) {
      p.arrow(36,top,A-36,top,'load',5)
      p.arrow(529,y+29,431,y+29,'reaction',4)
    }
    p.value(fmt(r.force,1)+' N',98,top-37,copper,27,'center',169)
    for(const [u,N] of [[A,r.left],[B,r.right]] as const) {
      if(N>.00001)p.arrow(u,y+55+68*N/(v.load+200),u,y+25,'reaction')
      else p.circle(u,y+23,12,ink,copper,4)
      p.value(fmt(N,1)+' N',u,507,mint,26)
    }
    p.tag(r.onset?outcomes[r.mode]:'Both feet planted',504,494,r.onset?copper:accent,27)
    p.dim(913,y,913,top,fmt(v.height)+' m')
  },
  challenge:{
    title:'Light the front row',
    brief:'Move the 600 N lamp at least 3.20 m from the left. Withstand a 300 N push at 2.00 m and μ = 0.40 without reaching either limit. Predict the first failure as the push rises.',
    twist:'New feet raise μ to 0.55, but the push now acts at 2.50 m. Keep the lamp, reach and 300 N push. Recheck the limiting mode.',
    answer:{position:3.2,push:300,prediction:1},
    alternate:{position:3.2,push:300,prediction:2,height:2.5,mu:.55},
    review:'At 3.20 m, slip begins at 320 N and lift at 440 N. With new feet and a higher push, the two thresholds become 440 N and 352 N. The left foot lifts first on the new stage. Both clear 300 N. I would measure static friction on the actual surface.',
    tradeoff:'An extra 50 mm of reach on the first stand lowers the lift threshold to 425 N. Slip still governs. On the taller stand, 3.30 m reach leaves only 17.5 N on the left foot at the specified push. Another 28 N of push lifts that foot.',
    check:(v,twist)=>{
      if(v.load!==600||v.push!==300||v.mu!==(twist?.55:.4)||v.height!==(twist?2.5:2))
        return {pass:false,reason:`Set the lamp to 600 N, push to 300 N, μ to ${twist?'0.55':'0.40'} and height to ${twist?'2.50':'2.00'} m.`}
      if(v.position<3.2) return {pass:false,reason:'The lamp needs to reach at least 3.20 m from the left.'}
      const r=stage(v)
      if(r.onset)return {pass:false,reason:'The stand reaches a limit at this setting. Can you recover some stabilizing moment arm?'}
      if(r.mode+1!==v.prediction)return {pass:false,reason:'The load case holds. Compare the two force thresholds to revise your prediction.'}
      const reserve=r.first-v.push
      const amount=reserve<.005?'a positive margin below 0.005':fmt(reserve)
      return {pass:true,reason:`${outcomes[r.mode]} at ${fmt(r.first)} N sets the limit. The command leaves ${amount} N before onset.`}
    }
  }
})
export default [wrench,feet,truss,tipping]
