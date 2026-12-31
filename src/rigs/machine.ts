import { axial, gearPair, joint, preloadBounds, transitionGap } from './physics'
import { control, count, eq, eventGrid, fmt, rig, metric, plot, preset, select, series, source } from './factory'
import { preloadDrawing, jointDrawing, fatigueDrawing } from './machine-joint'
import { gearDrawing } from './machine-gears'
import type { Values } from './types'

export { gearPair, preloadBounds } from './physics'

const gears=source('UMass Amherst, gears for motors','https://make.cs.umass.edu/uc/gears.html')
const fasteners=source('NASA RP-1228, Fastener Design Manual','https://ntrs.nasa.gov/citations/19900009424')
const springs=source('NASA, The Mechanism of Bolt Loading','https://ntrs.nasa.gov/citations/19930003224')
const fatigue=source('Fairfield University ME 311, fluctuating stress fatigue','https://faculty.fairfield.edu/wdornfeld/ME311/FluctuatingFatigue.pdf#page=2')
const fraction=control('fraction','Bolt load fraction C','',.1,.5,.025)
const torque=control('torque','Tightening torque','N·m',10,36,.5)
const scatter=control('scatter','Nut factor spread, ±','%',0,30,5)
const tensileArea=58e-6

const reduction=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>gearDrawing(p,v,t,baseline),
  id:'08-01',title:'One more gear under the bench',
  question:'The output turns the wrong way. Can an idler reverse it without changing the speed ratio?',
  instruction:'Insert an idler. Read the new output speed with its sign and compare the delivered torque and total efficiency.',
  controls:[select('idler','Gear train','Direct mesh','With idler'),count('driver','Driver teeth','teeth',18,60),count('driven','Output teeth','teeth',18,90),control('efficiency','Efficiency per mesh','',.8,1,.005),control('speed','Input speed','rpm',300,3000,50),control('torque','Input torque','N·m',1,10,.5)],
  defaults:{idler:0,driver:18,driven:54,efficiency:.96,speed:1200,torque:4},
  presets:[preset('Idler added',{idler:1}),preset('Lossless pair',{efficiency:1}),preset('Speed increase',{driver:54,driven:18})],
  assumptions:'Rigid external spur gears of matching pitch. The shafts can be repositioned. In the idler layout, the driver and output each mesh with the idler and no longer touch each other. Each mesh has the same specified efficiency. Assume steady speed and prescribed torque at each frame. Ignore bearings and inertia.',
  sign:'Input rotation is positive. A negative output speed denotes opposite rotation. Input and delivered torque and power are magnitudes.',
  limit:'A compound pair locked to one intermediate shaft can alter the ratio. Backlash and tooth bending also affect a real reversal.',
  sources:[gears],
  formula:eq`\omega_o=(-1)^n\omega_i\frac{N_i}{N_o},\qquad |T_o|=T_i\frac{N_o}{N_i}\eta^n`,
  symbols:'N counts teeth and n counts meshes. Angular velocities ω in rad/s include the direction. The displayed torque is a magnitude in N·m. Per-mesh efficiency η is a fraction. Delivered power magnitude |P| = |T| |ω| in W.',
  derive:'Each mesh pairs equal tangential pitch speeds and reverses direction. Multiply the two ratios in an idler train. Its tooth count cancels. If each mesh transmits less than 100% of its input power, the extra mesh reduces delivered torque.',
  counterexample:'A three-to-one speed reduction at 96% efficiency supplies 2.88 times the torque. Output power is still only 96% of input.',
  solve:(v,t)=>{
    const z=gearPair(v,t)
    const trace=(idler:number)=>series(idler?'With idler':'Direct',0,v.torque,T=>gearPair({...v,torque:T,idler}).outputTorque)
    return {
      metrics:[metric('speed','Output speed','rpm',z.out*30/Math.PI,3),metric('torque','Output torque','N·m',z.outputTorque,4),metric('ratio','Reduction ratio','',z.ratio,4),metric('efficiency','Total efficiency','%',z.eta*100,3),metric('power','Delivered power','W',z.outPower,3),metric('loss','Power lost','W',z.loss,3),metric('input','Input power','W',z.inPower,3)],
      plots:[plot('Torque through the train','Input torque','N·m','Output torque','N·m',[trace(0),trace(1)],v.torque*t),plot('Speed and direction','Input speed','rpm','Output speed','rpm',[series('Driven gear',300,3000,rpm=>Math.sign(z.out)*rpm/z.ratio)],v.speed)],
      description:`The ${fmt(v.driver)}-tooth driver turns the ${fmt(v.driven)}-tooth output at ${fmt(z.out*30/Math.PI,3)} rpm through ${v.idler?'two meshes':'one mesh'}. The train loses ${fmt(z.loss,3)} W.`,
      feedback:!z.inPower?'The gears are turning without torque. Both powers are zero. The efficiency shown is a model setting. Apply torque before comparing powers.':
        v.idler?`The two direction reversals cancel. The train delivers ${fmt(100*z.eta,3)}% of the input power after both meshes.`:'One mesh reverses the output. Replace it with an idler train and watch which readings depend on the extra contact.'
    }
  }
})

function tightening(v:Values,t:number){
  const T=v.torque*t,z=preloadBounds(T,v.factor,.01*v.scatter)
  const k=axial(200e9,tensileArea,v.length/1000)
  return {T,z,k}
}
const preload=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>preloadDrawing(p,v,tightening(v,t),baseline&&tightening(baseline,t)),
  id:'08-02',title:'One wrench setting, two stretches',
  question:'Two bolts reach the same torque. Which stretches farther if one has a lower nut factor?',
  instruction:'Raise tightening torque from 12 to 24 N·m. Compare the lowest and highest preloads with nominal stretch. Which end of the interval changes most?',
  controls:[torque,control('factor','Nominal nut factor K','',.15,.3,.005),scatter,control('length','Active bolt length','mm',25,100,5)],
  defaults:{torque:24,factor:.2,scatter:20,length:40},
  presets:[preset('No scatter',{scatter:0}),preset('Longer bolt',{length:80}),preset('Lower nut factor',{factor:.16})],
  assumptions:'One ideal elastic bolt with 10 mm nominal diameter, 58 mm² effective tensile area and E = 200 GPa. K combines thread and bearing friction in an empirical torque estimate. The ± spread is a deterministic bound around K. Each frame uses a separate torque setting.',
  sign:'Tightening torque and tensile preload are positive. Bolt stretch is the increase in active length.',
  limit:'K depends on threads, finish and lubrication. Prevailing torque, torsional stress, embedding, yielding and relaxation are omitted. These settings are illustrative and cannot specify an installation torque.',
  sources:[fasteners,springs],
  formula:eq`T=K d F_i,\qquad \Delta L=\frac{F_i L}{EA_t}`,
  symbols:'Torque T in N·m, dimensionless K, nominal diameter d and active length L in m, tensile area Aₜ in m², elastic modulus E in Pa and preload Fᵢ in N.',
  derive:'Invert the torque estimate at each bound of K. The smallest nut factor gives the greatest preload. Divide each preload by axial stiffness to get the stretch. Diameter in the torque estimate and area in the stiffness expression play different roles.',
  counterexample:'With a ±20% variation in K, the high preload is 125% of nominal and the low preload is about 83.3%. The inverse relationship makes this interval asymmetric.',
  solve:(v,t)=>{
    const {T,z,k}=tightening(v,t)
    const curves=[z.Klow,v.factor,z.Khigh].map((K,i)=>series(['Low K','Nominal','High K'][i],0,36,s=>preloadBounds(s,K,0).nominal/1000))
    return {
      metrics:[metric('nominal','Nominal preload','kN',z.nominal/1000,3),metric('low','Lowest preload','kN',z.low/1000,3),metric('high','Highest preload','kN',z.high/1000,3),metric('extension','Nominal stretch','µm',z.nominal/k*1e6,3),metric('lowStretch','Minimum stretch','µm',z.low/k*1e6,3),metric('highStretch','Maximum stretch','µm',z.high/k*1e6,3),metric('trial','High tensile stress','MPa',z.high/tensileArea/1e6,3)],
      plots:[plot('Torque and tension','Tightening torque','N·m','Preload','kN',curves,T),plot('Stretch at the current torque','Nut factor','', 'Stretch','µm',[series('Bolt',.1,.4,K=>preloadBounds(T,K,0).nominal/k*1e6)],v.factor)],
      description:`At ${fmt(T,3)} N·m the nut factor spans ${fmt(z.Klow,4)} to ${fmt(z.Khigh,4)}. The estimated bolt preload spans ${fmt(z.low/1000,3)} to ${fmt(z.high/1000,3)} kN.`,
      feedback:!T?'Increase tightening torque to see how the spread in friction changes bolt stretch.':!v.scatter?'With one nut factor, each torque gives one estimated preload. Introduce a spread in the nut factor to compare bolts at the same wrench setting.':'The bolt with the lower nut factor takes more preload. Check that end for high tensile stress and the other end for low clamp.',
      warning:transitionGap(z.high/tensileArea,360e6)>0?'The upper elastic trial exceeds the later mount exercise’s 360 MPa criterion even before external loading.':undefined
    }
  }
})

function clampState(v:Values,t:number){
  const applied=v.load*t,q=joint(v.preload*1000,v.fraction,applied*1000)
  return {applied,q}
}
const opening=rig({
  paint:(p,v,t,{baseline})=>jointDrawing(p,clampState(v,t),v,baseline&&clampState(baseline,t)),
  id:'08-03',title:'The moment clamp disappears',
  question:'An external pull reaches 8 kN. How much of it adds to bolt tension while the joint is closed?',
  instruction:'Try an external pull of 8, 16 and 20 kN. At each setting read bolt tension and remaining clamp. How is the extra pull carried?',
  controls:[control('load','External pull','kN',0,32,.5),control('preload','Initial preload','kN',0,22,.5),fraction],
  defaults:{load:8,preload:12,fraction:.25},
  presets:[preset('Just open',{load:16}),preset('Separated',{load:22}),preset('Flexible bolt',{fraction:.1})],
  assumptions:'A single concentric separating load acts on two linear springs representing the bolt and compressed members. C is bolt stiffness divided by the sum of bolt and member stiffnesses. Open faces carry zero compression. The bolt then carries the whole applied force.',
  sign:'Applied pull, bolt tension and remaining compression are positive magnitudes. Force balance requires bolt tension minus remaining clamp to equal applied pull.',
  limit:'Eccentricity, prying, local contact loss and multiple bolts can change the load path. The model does not compute a physical opening width.',
  sources:[springs,fasteners],
  formula:eq`F_b=\max(F,F_i+CF),\quad F_c=\max(0,F_i-(1-C)F)`,
  symbols:'Forces are in N. F is separating load, Fᵢ the initial preload, Fᵦ the bolt tension and F꜀ remaining clamp. The fraction C is dimensionless.',
  derive:'While the faces touch, the bolt stretches by the same amount that member compression relaxes. Stiffness divides the load increment. At Fᵢ/(1−C) the clamp runs out. Further pull goes entirely into the bolt.',
  counterexample:'A bolt can carry more tension than the applied pull. The compressed faces still push in the same direction as that pull on the isolated half of the joint.',
  solve:(v,t)=>{
    const {applied,q}=clampState(v,t)
    const threshold=transitionGap(q.threshold,32000)===0?32:q.threshold/1000
    const grid=eventGrid(0,32,1,threshold,'Separation')
    const curve=(name:string,key:'bolt'|'clamp')=>grid.trace(name,x=>joint(v.preload*1000,v.fraction,x*1000)[key]/1000)
    return {
      metrics:[metric('bolt','Bolt tension','kN',q.bolt/1000,4),metric('clamp','Remaining clamp','kN',q.clamp/1000,4),metric('threshold','Separation load','kN',threshold,4),metric('load','Applied pull','kN',applied,4),metric('gain','Added tension','kN',q.bolt/1000-v.preload,4)],
      plots:[{
        ...plot('Load sharing and separation','Applied pull','kN','Force','kN',[curve('Bolt','bolt'),curve('Clamp','clamp'),grid.trace('Pull',x=>x)],applied),
        landmark:grid.landmark
      }],
      description:`At ${fmt(applied,4)} kN pull, bolt tension is ${fmt(q.bolt/1000,4)} kN. Remaining clamp is ${fmt(q.clamp/1000,4)} kN. The joint ${q.separated?'has zero clamp':'is closed'}.`,
      feedback:q.separated?'The faces have run out of compression. Every additional newton now goes into bolt tension.':
        threshold>32?'The joint retains clamp even at the 32 kN test limit. In this simulation, reduce the initial preload to observe separation.':
        `The bolt takes ${fmt(100*v.fraction)}% of each extra newton. The other ${fmt(100*(1-v.fraction))}% relieves compression in the members.`,
      warning:q.separated?'Clamp has reached zero. The remaining load calculation uses the bolt alone.':undefined
    }
  }
})

/** Exercise properties, independent of installation specifications. */
const endurance=100e6,ultimate=800e6
export function cyclicJoint(preload:number,C:number,minimum:number,maximum:number) {
  if(minimum>maximum)throw new RangeError('The lower cyclic load must be at or below the upper load.')
  const lo=joint(preload,C,minimum),hi=joint(preload,C,maximum)
  const amplitude=(hi.bolt-lo.bolt)/(2*tensileArea)
  const mean=(hi.bolt+lo.bolt)/(2*tensileArea)
  const peak=hi.bolt/tensileArea,index=amplitude/endurance+mean/ultimate
  return {amplitude,mean,peak,index,remaining:hi.clamp,opens:hi.separated}
}
/** Finite candidate set is exact. Each extreme tension is piecewise affine in
 * preload. Their mean, difference and Goodman sum can turn at the two
 * separation loads or at interval endpoints, nowhere else.
 */
export function mountSweep(v:Values) {
  const loads=preloadBounds(v.torque,.2,v.scatter/100)
  const min=1000*v.minimum,max=1000*v.maximum
  const at=(preload:number)=>cyclicJoint(preload,v.fraction,min,max)
  const weak=at(loads.low),strong=at(loads.high)
  const cuts=Array.from(new Set([loads.low,loads.high,(1-v.fraction)*min,(1-v.fraction)*max].filter(x=>x>=loads.low&&x<=loads.high))).sort((a,b)=>a-b)
  const states=cuts.map(preload=>({preload,...at(preload)}))
  const worst=states.reduce((a,b)=>b.index>a.index?b:a)
  return {loads,weak,strong,worst,states,min,max}
}

// The free-play warning and both briefs use the same mechanical limits.
function mountLimits(z:ReturnType<typeof mountSweep>) {
  return {
    lowClamp:z.weak.remaining<500-1e-8,
    highStress:transitionGap(z.strong.peak,360e6)>0,
    highIndex:transitionGap(z.worst.index,.7)>0
  }
}

function cycleFeedback(z:ReturnType<typeof mountSweep>,fraction:number) {
  const peakThreshold=(1-fraction)*z.max
  if(!z.weak.opens)return `The faces stay together throughout the cycle. The alternating stress is ${fmt(z.weak.amplitude/1e6,3)} MPa. Increasing preload while the faces stay together raises the mean stress.`
  if(transitionGap(z.loads.low,peakThreshold)===0)return 'At the lowest preload, clamp first reaches zero at peak pull. The load then falls. Both preload limits give the same stress amplitude.'
  if(transitionGap(z.loads.low,(1-fraction)*z.min)<=0)return 'At the lowest preload, the faces have no compression even at minimum pull. The bolt carries the entire pull throughout the cycle.'
  if(z.strong.opens)return 'Even the highest preload loses clamp by peak pull. Wherever the faces lose compression, the bolt carries the entire pull.'
  return 'At the lowest preload, clamp reaches zero before peak pull. From there each additional newton goes into the bolt. At the highest preload the faces stay together.'
}

function cycleAt(v:Values){
  const z=mountSweep(v)
  const ext=(u:number)=>z.min+(z.max-z.min)*(1-Math.cos(2*Math.PI*u))/2
  const stress=(pre:number,u:number)=>joint(pre,v.fraction,ext(u)).bolt/tensileArea/1e6
  return {z,ext,stress}
}
const fatigueRig=rig({
  paint:(p,v,t,{baseline})=>{
    const {z,ext,stress}=cycleAt(v)
    fatigueDrawing(p,v,t,z,ext(t),stress,baseline&&mountSweep(baseline))
  },
  id:'08-04',title:'The bolt that sees every cycle',
  question:'Can more preload keep the mount shut and still make a fatigue check worse?',
  instruction:'Increase tightening torque from 20 to 24 and then 30 N·m. Compare minimum clamp and the worst fatigue index. Which reading first becomes a concern?',
  controls:[torque,scatter,fraction,control('minimum','Minimum pull','kN',0,5,.5),control('maximum','Maximum pull','kN',8,20,.5)],
  defaults:{torque:20,scatter:20,fraction:.25,minimum:2,maximum:12},
  presets:[preset('Narrow scatter',{scatter:10}),preset('High preload',{torque:34}),preset('Revised load',{maximum:16})],
  assumptions:'The external pull varies sinusoidally between two positive or zero bounds. Use the axial two-spring model with immediate reclosure and no hysteresis. The 10 mm bolt has 58 mm² tensile area. Nut factor is 0.20 with the selected relative spread. Teaching inputs for the modified Goodman check are 100 MPa endurance strength and 800 MPa ultimate strength.',
  sign:'Bolt tension and remaining compression are magnitudes. Stress amplitude is half the range. The fatigue index is the sum of the two normalized stresses. The peak, minimum clamp and maximum index can occur at different tightenings.',
  limit:'This simplified screening calculation excludes thread stress concentration, bending, residual torque, installation damage, preload loss and a service spectrum. It gives no cycle count or qualification.',
  sources:[springs,fasteners,fatigue],
  formula:eq`\sigma_a=\frac{\sigma_{\max}-\sigma_{\min}}2,\quad \sigma_m=\frac{\sigma_{\max}+\sigma_{\min}}2,\quad U=\frac{\sigma_a}{S_e}+\frac{\sigma_m}{S_{ut}}`,
  symbols:'At each preload, divide extreme bolt tensions in N by tensile area in m². Use consistent stress units for amplitude σₐ, mean σₘ, endurance strength Sₑ and ultimate strength Sᵤₜ. Index U is dimensionless.',
  derive:'Find both extreme bolt tensions at each tightening. If the joint opens, switch to the full external pull for that part of the cycle. While it stays shut, more preload raises the mean without changing the range. The index is linear between changes of contact state, so check both ends of the preload interval and each opening threshold inside it.',
  counterexample:'A more compliant bolt lowers C and can reduce alternating stress while closed. It also lets the members lose clamp faster. Early separation can erase the fatigue benefit.',
  solve:(v,t)=>{
    const {z,ext,stress}=cycleAt(v),limits=mountLimits(z)
    const weak=series('Low preload',0,100,x=>stress(z.loads.low,x/100),100)
    const strong=series('High preload',0,100,x=>stress(z.loads.high,x/100),100)
    const c=(pre:number,x:number)=>joint(pre,v.fraction,ext(x/100)).clamp/1000
    return {
      metrics:[metric('clamp','Minimum clamp','kN',z.weak.remaining/1000,4),metric('peak','Highest peak','MPa',z.strong.peak/1e6,3),metric('index','Worst fatigue index','',z.worst.index,5),metric('amplitude','Amplitude at worst U','MPa',z.worst.amplitude/1e6,3),metric('mean','Mean at worst U','MPa',z.worst.mean/1e6,3),metric('critical','Preload at worst U','kN',z.worst.preload/1e3,4),metric('current','Current external pull','kN',ext(t)/1000,4),metric('weak','Low-end stress now','MPa',stress(z.loads.low,t),3),metric('strong','High-end stress now','MPa',stress(z.loads.high,t),3)],
      plots:[plot('Different tightenings over one cycle','Cycle','%','Tensile stress','MPa',[weak,strong],100*t),plot('Contact over the cycle','Cycle','%','Clamp','kN',[series('Low preload',0,100,x=>c(z.loads.low,x),100),series('High preload',0,100,x=>c(z.loads.high,x),100)],100*t)],
      description:`The preload interval is ${fmt(z.loads.low/1e3,4)} to ${fmt(z.loads.high/1e3,4)} kN. Minimum clamp is ${fmt(z.weak.remaining/1e3,4)} kN. The highest trial stress is ${fmt(z.strong.peak/1e6,3)} MPa and the worst index is ${fmt(z.worst.index,5)}.`,
      feedback:cycleFeedback(z,v.fraction),
      warning:[
        z.weak.opens?'At least one possible tightening loses clamp.':
          limits.lowClamp&&'The lowest preload leaves less than the required 0.50 kN of clamp at peak pull.',
        limits.highStress&&'The high-preload end exceeds the 360 MPa exercise bound.',
        limits.highIndex&&'The worst fatigue index exceeds 0.70. Compare the mean and alternating contributions at that preload.'
      ].filter(Boolean).join(' ')||undefined
    }
  },
  challenge:{
    title:'Keep the gearbox clamped',
    brief:'A gearbox mount sees a pull that cycles from 2 to 12 kN. The nut factor varies by ±20%. Choose a tightening torque and bolt load fraction C that keep at least 0.50 kN of clamping force at every preload. Limit peak tensile stress to 360 MPa and fatigue index U to 0.70.',
    twist:'The pull now cycles from 2 to 16 kN. The process can hold a spread from ±10% to ±20%. Choose a spread in that range and retune the mount. Keep all three limits.',
    answer:{torque:24,fraction:.25},
    alternate:{maximum:16,torque:28,scatter:10,fraction:.25},
    review:'At 24 N·m and C = 0.25 the preload spans 10–15 kN. Minimum clamp is 1 kN, peak stress 310.34 MPa and worst U is 0.577. For 16 kN I tighten to 28 N·m with ±10% scatter. Minimum clamp becomes 0.727 kN, peak stress 337.16 MPa and worst U is 0.685. I would measure installed stretch and check for prying.',
    tradeoff:'Backing off to 23.5 N·m reduces peak stress to 304.96 MPa and leaves 0.792 kN clamp. In the revised setup, 27.5 N·m brings peak stress down to 332.38 MPa. Clamp lands exactly at 0.50 kN, leaving no room for further preload loss.',
    check:(v,twist)=>{
      if(v.minimum!==2||v.maximum!==(twist?16:12))return {pass:false,reason:twist?'Restore a 2–16 kN load cycle.':'Keep the load between 2 and 12 kN.'}
      if(twist?v.scatter<10||v.scatter>20:v.scatter!==20)return {pass:false,reason:twist?'Use a nut factor spread of ±10% through ±20%.':'Keep the original ±20% nut factor spread.'}
      const z=mountSweep(v),limits=mountLimits(z)
      if(limits.lowClamp)return {pass:false,reason:'The low-preload end leaves too little clamp. Compare a higher tightening torque with a different load fraction.'}
      if(limits.highStress)return {pass:false,reason:'Peak tensile stress is too high at the strongest tightening. Check the nut factor spread before increasing torque.'}
      if(limits.highIndex)return {pass:false,reason:'The fatigue index is too high. Decide whether the mean or amplitude consumes the larger share.'}
      return {pass:true,reason:`Across the interval, minimum clamp is ${fmt(z.weak.remaining/1000,4)} kN, peak stress ${fmt(z.strong.peak/1e6,3)} MPa and worst U ${fmt(z.worst.index,5)}.`}
    }
  }
})
export default [reduction,preload,opening,fatigueRig]
