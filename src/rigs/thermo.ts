import { choiceIndex, gasConstant as R, ideal, positive, range, transitionGap } from './physics'
import { control, eq, fmt, lerp, rig, metric, plot, level, pointSeries, preset, select, series, source } from './factory'
import { cylinderDrawing, processDrawing, orderDrawing, cycleDrawing } from './thermo-process'
import type { Point, Values } from './types'

const text='https://openstax.org/books/university-physics-volume-2/pages/'
const gas=source('OpenStax University Physics II, ideal gas','https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas')
const law=source('OpenStax University Physics II, first law',text+'3-3-first-law-of-thermodynamics')
const adiabatic=source('OpenStax University Physics II, adiabatic processes',text+'3-6-adiabatic-processes-for-an-ideal-gas')
const carnot=source('OpenStax University Physics II, Carnot cycle',text+'4-5-the-carnot-cycle')
const entropy=source('OpenStax University Physics II, entropy',text+'4-6-entropy')
const engine=source('Ohio University, the ideal Stirling engine','https://sites.ohio.edu/urieli/thermo/Intro/Chapt.1_6/Chapter3b.html')

const V0=.0012,T0=300,N=.05,cv=2.5*R,gamma=1.4
const ratio=control('ratio','Final / initial volume','',.6,2.5,.05)
const temperature=control('temperature','Final temperature','K',250,600,5)
const gasSpec='A sealed piston contains 0.050 mol of ideal gas at 300 K in 1.20 L. Take constant molar heat capacity at fixed volume of 2.5R and heat capacity ratio 1.40. Neglect kinetic and potential energy changes.'
const signs='Absolute pressure in the state equation. Heat into the gas and work done by the gas are positive. Use ΔU = Q − W.'

interface GasState {V:number; T:number; p:number}
interface Account extends GasState {W:number; Q:number; U:number}
/** The ledger retains signed values. The spoken description names the
 * direction of each net transfer so a negative amount cannot sound like
 * heat supplied to the gas or mechanical output from the gas. */
function transfers({Q,W}:Account){
  const magnitude=(x:number)=>Math.abs(x)<.00005?Math.abs(x).toExponential(2):fmt(Math.abs(x),4)
  const heat=Q===0?'Net heat transfer is zero.':
    `Net heat ${Q>0?'into':'out of'} the gas is ${magnitude(Q)} J.`
  const work=W===0?'Net boundary work is zero.':
    `Net work done ${W>0?'by':'on'} the gas is ${magnitude(W)} J.`
  return heat+' '+work
}
function pv(samples:GasState[],point:GasState,other?:GasState[]) {
  const pairs=(s:GasState[])=>s.map((z):Point=>[z.V*1000,z.p/1000])
  return plot('Pressure–volume path','Volume','L','Absolute pressure','kPa',[
    pointSeries('Selected path',pairs(samples)),...(other?[pointSeries('Other path',pairs(other))]:[])
  ],point.V*1000,other?{by:'step',note:'Each row compares the same fraction of two paths. Check the volume on each path before comparing pressures.'}:undefined)
}
function account(samples:Account[],time:number) {
  const pairs=(key:'Q'|'W'|'U')=>samples.map((z,i):Point=>[i*100/(samples.length-1),z[key]])
  return plot('Cumulative gas balance','Path completed','%','Energy','J',[
    pointSeries('Heat into gas',pairs('Q')),pointSeries('Work by gas',pairs('W')),pointSeries('Change in stored energy',pairs('U'))
  ],time*100)
}
function states<T>(at:(t:number)=>T,n=80){
  return Array.from({length:n+1},(_,i)=>at(i/n))
}
function readings(z:Account,energy='Change in energy'){
  return [metric('work','Work by gas','J',z.W,4),metric('heat','Heat into gas','J',z.Q,4),metric('stored',energy,'J',z.U,4),
    metric('pressure','Absolute pressure','kPa',z.p/1e3,4),metric('volume','Volume','L',z.V*1000,5),metric('temperature','Gas temperature','K',z.T,3)]
}

/** Piston position and temperature are commanded in both tests. The gas
 * exchange in pressure-controlled mode supplies the required mole change.
 */
export function cylinder(v:Values,t=1) {
  choiceIndex(v.valve,1)
  range(t)
  const V=lerp(V0,positive(v.volume)*1e-3,t),T=lerp(T0,positive(v.temperature),t)
  const p=v.valve?ideal(N,T0,V0):ideal(N,T,V)
  const n=v.valve?p*V/(R*T):N
  return {V,T,p,n,gauge:transitionGap(p,positive(v.surroundings)*1000)}
}
const piston=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>cylinderDrawing(p,v,cylinder(v,t),cylinder(v,0),baseline&&cylinder(baseline,t)),
  id:'09-01',title:'What stays inside the cylinder?',
  question:'Push the piston out to twice the volume at the same temperature. Must pressure fall by half?',
  instruction:'Switch the boundary from “Sealed charge” to “Pressure regulator”. Compare absolute pressure and the amount of gas after the same piston travel.',
  controls:[select('valve','Boundary','Sealed charge','Pressure regulator'),control('volume','Final volume','L',.6,2.4,.05),temperature,control('surroundings','Outside pressure','kPa',80,120,1)],
  defaults:{valve:0,volume:2.4,temperature:300,surroundings:100},
  presets:[preset('Regulated expansion',{valve:1}),preset('Double both',{temperature:600}),preset('Locked piston',{volume:1.2,temperature:450})],
  assumptions:'Initially 0.050 mol occupies 1.20 L at 300 K. An ideal regulator can add or remove gas to hold the initial absolute pressure. The actuator prescribes volume. Temperature is imposed. Each state is uniform. The regulator model reports inventory only.',
  sign:'Pressure in pV = nRT is absolute. Gauge pressure is the difference from the outside pressure. Positive change in moles means gas entered.',
  limit:'A real fill transient can have temperature gradients. An energy balance for the regulated cylinder must include the enthalpy carried with the exchanged mass.',
  sources:[gas,law],
  formula:eq`pV=nRT,\qquad p_g=p-p_{\rm out}`,
  symbols:'p is absolute pressure in Pa, V in m³, n in mol and T in K. R ≈ 8.31446 J/(mol·K). One liter is 0.001 m³. Gauge pressure p_g can be negative.',
  derive:'First evaluate the initial pressure from the known charge. With the valve shut, keep the amount fixed and solve for pressure. With the regulator active, keep pressure fixed and solve for the amount present at each new volume and temperature.',
  counterexample:'A larger cylinder can have unchanged pressure even with its valve shut. Doubling absolute temperature and volume together keeps their ratio unchanged.',
  solve:(v,t)=>{
    const z=cylinder(v,t),at=(u:number)=>cylinder(v,u)
    const change=transitionGap(z.n,N),amount=Math.abs(change)
    return {
      metrics:[metric('p','Absolute pressure','kPa',z.p/1e3,4),metric('gauge','Gauge pressure','kPa',z.gauge/1e3,4),metric('n','Gas inventory','mol',z.n,6),metric('change','Change in inventory','mol',change,6),metric('volume','Volume','L',z.V*1000,4),metric('temperature','Temperature','K',z.T,3)],
      plots:[pv(states(at),z,states(u=>cylinder({...v,valve:1-v.valve},u))),plot('Amount inside the boundary','Path completed','%','Gas','mol',[series('In cylinder',0,100,x=>at(x/100).n)],100*t)],
      description:`At ${fmt(z.V*1000,4)} L and ${fmt(z.T,3)} K the ${v.valve?'regulated':'sealed'} cylinder contains ${fmt(z.n,6)} mol at ${fmt(z.p/1e3,4)} kPa absolute. Gauge pressure is ${fmt(z.gauge/1e3,4)} kPa.`,
      feedback:v.valve?change===0?'No net gas exchange is required at this state. Compare volume and absolute temperature ratios.':`The regulator has ${change>0?'added':'removed'} ${amount<5e-7?amount.toExponential(2):fmt(amount,6)} mol to hold the starting pressure.`:
        z.gauge===0?'The gas pressure matches the outside pressure. The gauge reads zero and the absolute pressure is positive.':
        z.gauge<0?'The gas is below outside pressure. The actuator holds the piston there, and the absolute pressure remains positive.':'The sealed charge keeps every mole. Compare the temperature ratio with the volume ratio to predict pressure.'
    }
  }
})

/** Reversible isothermal, isobaric or adiabatic path from one common state.
 * Stable logarithm for near-zero strokes. All state and account fields in SI.
 */
export function gasProcess(v:Values,t=1):Account {
  choiceIndex(v.process,2)
  const ratio=1+(positive(v.ratio)-1)*range(t),V=V0*ratio
  const logarithm=Math.log1p(ratio-1)
  const T=v.process===0?T0:v.process===1?T0*ratio:T0*Math.exp((1-gamma)*logarithm)
  const U=N*cv*(T-T0)
  const W=v.process===0?N*R*T0*logarithm:v.process===1?N*R*T0*(ratio-1):-U
  return {V,T,p:ideal(N,T,V),W,Q:U+W,U}
}
const paths=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>processDrawing(p,v,gasProcess(v,t),t,
    p.diagram?states(u=>gasProcess(v,u)):[],baseline&&gasProcess(baseline,t)),
  id:'09-02',title:'Three ways to move one piston',
  question:'The piston reaches the same volume on three runs. Which run cools the gas as it expands?',
  instruction:'Run all three processes to the same volume. Compare the final gas temperatures and work by the gas. Which run cools during expansion?',
  controls:[select('process','Process','Isothermal','Constant pressure','Reversible adiabatic'),ratio],
  defaults:{process:0,ratio:2},
  presets:[preset('Constant pressure',{process:1}),preset('Insulated expansion',{process:2}),preset('Insulated compression',{process:2,ratio:.7}),preset('No stroke',{ratio:1})],
  assumptions:gasSpec+' Frictionless quasi-static motion. For the adiabatic path, heat transfer is zero and the process is reversible.',
  sign:signs,
  limit:'Insulation alone does not make a process reversible. A free expansion into a vacuum has no piston work and does not follow this adiabatic curve.',
  sources:[gas,adiabatic,law],
  formula:eq`W=\int_{V_1}^{V_2}p\,dV,\quad W_T=nRT\ln(V_2/V_1),\quad pV^\gamma=\mathrm{constant}\ \text{(reversible adiabatic)}`,
  symbols:'Boundary work W in J, pressure p in Pa and V in m³. Gas amount n in mol and T in K. Use R ≈ 8.31446 J/(mol·K). The logarithm uses a dimensionless volume ratio. Heat capacity ratio γ = 1.40.',
  derive:'At fixed temperature, substitute nRT/V into the work integral. Fixed pressure instead gives a rectangle of height p. On the insulated reversible path the internal energy supplies the expansion work, so temperature falls.',
  counterexample:'At fixed pressure an expanding ideal gas must warm. The extra energy entering as heat supplies both expansion work and a rise in stored energy.',
  solve:(v,t)=>{
    const z=gasProcess(v,t),labels=['Isothermal','Constant pressure','Adiabatic']
    const curves=labels.map((label,process)=>pointSeries(label,states(u=>{
      const z=gasProcess({...v,process},u)
      return [z.V*1000,z.p/1000] as Point
    })))
    return {
      metrics:readings(z),
      plots:[plot('Three pressure paths','Volume','L','Pressure','kPa',curves,z.V*1000),account(states(u=>gasProcess(v,u)),t)],
      description:`${labels[v.process]} path. The gas occupies ${fmt(z.V*1000,4)} L at ${fmt(z.T,3)} K. ${transfers(z)}`,
      feedback:transitionGap(z.V,V0)===0?'All three paths begin at the same point. Increase or reduce the volume to separate them.':v.process===2?z.W>0?'With no incoming heat, expansion work comes from stored energy. The gas cools.':'Compression raises stored energy by the work supplied to the insulated gas.':v.process===0?'At constant temperature, an ideal gas keeps its internal energy. Its signed heat and work are equal.':'Pressure stays constant. The signed work equals the rectangular area, and the gas temperature tracks the volume.'
    }
  }
})

/** Connect the same endpoints with one isochore and one isotherm.
 * Each leg occupies half of the replay, not necessarily half of real time.
 */
export function twoLeg(v:Values,t=1):Account {
  choiceIndex(v.order,1)
  const u=Math.min(1,2*range(t)),z=Math.max(0,2*t-1)
  const T=lerp(T0,positive(v.temperature),v.order?z:u)
  const V=V0*(1+(positive(v.ratio)-1)*(v.order?u:z))
  const W=N*R*(v.order?T0:v.temperature)*Math.log(V/V0)
  const U=N*cv*(T-T0)
  return {V,T,p:ideal(N,T,V),W,U,Q:U+W}
}
// A learner can pause exactly at the handoff. The meters show totals since
// the start, while the fixed condition applies to just one leg.
function pathFeedback(v:Values,t:number,delta:number) {
  const volumeLeg=v.ratio===1?'The piston stays put at its starting volume. No energy crosses the boundary during this leg.':
    'At constant temperature, the heat increment equals the work increment. Stored energy stays fixed.'
  const thermalLeg=v.temperature===T0?'The temperature setting is unchanged. No energy crosses the boundary during this leg.':
    'At constant volume there is no piston work. The heat increment equals the change in stored energy.'
  if(t===1){
    if(v.temperature===T0&&v.ratio===1)return 'Both settings are unchanged. Neither run exchanges heat or work.'
    if(v.temperature===T0||v.ratio===1)return 'One leg has zero length, so changing the order leaves the same path.'
    return `The two stored energy changes agree. The heat difference is ${fmt(delta,4)} J, exactly the difference in work.`
  }
  if(t===.5)return 'End of the first leg. '+(v.order?volumeLeg:thermalLeg)
  return (t<.5)!==Boolean(v.order)?thermalLeg:volumeLeg
}
const books=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>orderDrawing(p,v,twoLeg(v,t),t,
    p.diagram?states(u=>twoLeg(v,u)):[],p.diagram?states(u=>twoLeg({...v,order:1-v.order},u)):[],
    baseline&&twoLeg(baseline,t)),
  id:'09-03',title:'Two paths to one piston stop',
  question:'Two runs end at the same pressure, volume and temperature. Did they need the same heat input?',
  instruction:'Try “Temperature first” and then “Volume first”. Compare work by the gas, heat input and change in stored energy at the end of both runs.',
  controls:[select('order','First change','Temperature first','Volume first'),temperature,ratio],
  defaults:{order:0,temperature:450,ratio:1.5},
  presets:[preset('Volume first',{order:1}),preset('Compression',{ratio:.7}),preset('Isothermal limit',{temperature:300})],
  assumptions:gasSpec+' The temperature step holds volume fixed. The volume step holds temperature fixed. Both legs are quasi-static and take half the replay each. Only pressure work crosses the moving boundary.',
  sign:signs,
  limit:'An open cylinder also exchanges energy with the entering or leaving gas. Electrical or shaft work would need additional terms.',
  sources:[law,gas],
  formula:eq`\Delta U=nC_v(T_2-T_1),\qquad Q=\Delta U+W`,
  symbols:'Stored energy change ΔU, net heat Q and work by the gas W are in J. n is amount in mol, Cᵥ molar heat capacity in J/(mol·K), temperatures in K.',
  derive:'The constant-volume leg changes stored energy without piston work. The isothermal leg changes volume without changing ideal-gas internal energy. Moving that leg to another temperature changes its pressure at every volume and therefore its work.',
  counterexample:'If the final temperature equals the initial value, the two paths coincide. Otherwise even identical endpoints can hide different heat inputs.',
  solve:(v,t)=>{
    const z=twoLeg(v,t),other={...v,order:1-v.order},samples=states(u=>twoLeg(v,u))
    const delta=twoLeg(v).W-twoLeg(other).W
    return {
      metrics:[...readings(z),metric('difference','Final work difference','J',delta,4)],
      plots:[pv(samples,z,states(u=>twoLeg(other,u))),account(samples,t)],
      description:`${transfers(z)} Stored energy has changed by ${fmt(z.U,4)} J. The final work difference, selected path minus the other path, is ${fmt(delta,4)} J.`,
      feedback:pathFeedback(v,t,delta)
    }
  }
})

/** Idealized Stirling path, with a reversible store carrying a fraction of
 * each isochoric heat flow. The balance Q applies to gas alone. Hot and cold
 * flows below apply to the gas plus store, positive magnitudes per cycle.
 */
export function pistonCycle(v:Values,t=1) {
  const cold=positive(v.cold),hot=positive(v.hot),r=positive(v.ratio),e=range(v.recovery)
  if(hot<=cold||r<=1)throw new RangeError('An engine needs a hotter source and an expansion ratio above one.')
  const s=4*range(t)
  const heating=Math.min(1,s),expanding=Math.max(0,Math.min(1,s-1))
  const cooling=Math.max(0,Math.min(1,s-2)),compressing=Math.max(0,s-3)
  const T=cold+(hot-cold)*(heating-cooling)
  const V=V0*(1+(r-1)*(expanding-compressing))
  const volumeHigh=1+(r-1)*expanding,volumeLow=1-(r-1)/r*compressing
  const W=N*R*(hot*Math.log(volumeHigh)+cold*Math.log(volumeLow))
  const U=N*cv*(T-cold),Q=U+W
  const heatIso=N*cv*(hot-cold),loss=(1-e)*heatIso
  const work=N*R*(hot-cold)*Math.log(r)
  const heatIn=N*R*hot*Math.log(r)+loss,heatOut=N*R*cold*Math.log(r)+loss
  const generated=loss*(1/cold-1/hot)
  const efficiency=work/heatIn,ceiling=1-cold/hot
  const store=e*heatIso*(cooling-heating)
  const fromHot=loss*heating+N*R*hot*Math.log(volumeHigh)
  const toCold=loss*cooling-N*R*cold*Math.log(volumeLow)
  return {T,V,p:ideal(N,T,V),W,U,Q,store,fromHot,toCold,work,heatIn,heatOut,efficiency,ceiling,generated,peak:ideal(N,hot,V0)}
}
function cyclePhase(t:number){
  return t===0?'Starting state':t===1?'Back at the starting state':
    t===.25?'End of heating':t===.5?'End of hot expansion':t===.75?'End of cooling':
    ['Heating at fixed volume','Hot expansion','Cooling at fixed volume','Cold compression'][Math.floor(4*t)]
}
const cycle=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>{
    const state={...v,recovery:v.recovery/100}
    cycleDrawing(p,v,pistonCycle(state,t),t,p.diagram?states(u=>pistonCycle(state,u),120):[],cyclePhase(t),
      -pistonCycle({...state,recovery:1},.25).store,
      baseline&&pistonCycle({...baseline,recovery:baseline.recovery/100},t))
  },
  id:'09-04',title:'Closing the engine loop',
  question:'Could the same piston loop deliver the same work with less heat from the burner?',
  instruction:'Raise heat recovery from 0% to 90%. Read the net work per cycle and heat supplied by the hot side. Which changes more?',
  controls:[control('recovery','Heat recovered','%',0,100,5),control('hot','Hot reservoir','K',450,700,5),control('cold','Cold reservoir','K',250,400,5),control('ratio','Maximum / minimum volume','',1.1,3,.05)],
  defaults:{hot:600,cold:300,ratio:2,recovery:0},duration:8,
  presets:[preset('Partial recovery',{recovery:80}),preset('Perfect recovery',{recovery:100}),preset('Warmer sink',{cold:350})],
  assumptions:'A sealed 0.050 mol ideal gas begins cold at 1.20 L. Heat capacity at constant volume is 2.5R per mole. Heat at fixed volume, expand isothermally, cool at fixed volume, compress isothermally. A cyclic ideal store recovers the chosen fraction of constant-volume heat. The two reservoirs supply and receive the remainder. No friction or pressure losses.',
  sign:'Heat into the gas and work by the gas are positive. Reservoir readings are magnitudes. For the combined gas and store, subtract heat rejected and work done from heat received to find the change in energy. Compare readings over the same part of the cycle. Each leg takes a quarter of the replay. The replay does not predict power.',
  limit:'Perfect recovery and reversible isothermal exchange are limiting cases. Real heat exchangers require time and finite temperature differences. This ideal loop cannot establish the output rate of an engine.',
  sources:[engine,carnot,entropy,law],
  formula:eq`W=nR(T_h-T_c)\ln r,\quad \eta=W/Q_h,\quad S_{\rm gen}=Q_c/T_c-Q_h/T_h`,
  symbols:'Hot and cold reservoir temperatures Tₕ, T꜀ in K. Volume ratio r is dimensionless. Use R ≈ 8.31446 J/(mol·K). Heat magnitudes Qₕ and Q꜀ and net work W in J per cycle. Entropy generated in J/K per cycle. Efficiency η is bounded by 1 − T꜀/Tₕ.',
  derive:'Only the two isotherms do work. Their difference is the loop area. Recovery reduces external heat input and rejection equally, leaving the loop unchanged. Gas and store return to their initial states. The reservoir entropy changes therefore sum to total entropy generation.',
  counterexample:'Perfect recovery can bring this ideal Stirling cycle to the Carnot ceiling while rejecting heat to the colder reservoir. Zero net change in gas entropy does not imply zero rejected heat.',
  solve:(v,t)=>{
    const state={...v,recovery:v.recovery/100}
    const z=pistonCycle(state,t),samples=states(u=>pistonCycle(state,u),120)
    const phase=cyclePhase(t)
    return {
      metrics:[metric('cycle','Net work per cycle','J',z.work,4),metric('heatIn','Heat from hot side per cycle','J',z.heatIn,4),metric('heatOut','Heat to cold side per cycle','J',z.heatOut,4),metric('efficiency','Cycle efficiency','%',z.efficiency*100,4),metric('ceiling','Carnot ceiling','%',z.ceiling*100,4),metric('entropy','Entropy generated per cycle','J/K',z.generated,6),metric('peak','Peak pressure','kPa',z.peak/1e3,3),
        ...readings(z,'Gas energy change'),metric('store','Store energy change','J',z.store,4),
        metric('fromHot','From hot side so far','J',z.fromHot,4),metric('toCold','To cold side so far','J',z.toCold,4)],
      plots:[pv(samples,z),account(samples,t),plot('Heat recovery and the ceiling','Recovered fraction','%','Efficiency','%',[series('Engine',0,100,x=>pistonCycle({...state,recovery:x/100}).efficiency*100),level('Carnot',z.ceiling*100)],v.recovery)],
      description:`${phase}. Gas pressure is ${fmt(z.p/1000,3)} kPa at ${fmt(z.V*1000,4)} L. So far the hot side has supplied ${fmt(z.fromHot,4)} J and the cold side has received ${fmt(z.toCold,4)} J.`,
      feedback:t===1?v.recovery===100?'The store returns all of the constant-volume heat. With reversible isotherms the engine reaches the Carnot ceiling. The cold reservoir still receives heat.':
        `Stored energy returns to its starting value. Subtract ${fmt(z.heatOut,3)} J rejected from ${fmt(z.heatIn,3)} J supplied to recover the cycle work.`:
        t<=.25?'The piston stays still throughout heating. Add the gas and store energy changes. Their sum equals the heat supplied by the hot side so far.':
        t<=.5?'During hot expansion the gas stays at one temperature. Each extra joule from the hot side leaves as piston work.':
        t<=.75?'During cooling the piston stays still again. Compare the gas and store energy changes at 50% and 75% of the cycle. The combined drop goes to the cold side.':
        'Cold compression takes work. The cumulative work by the gas falls as the cold side receives heat.'
    }
  },
  challenge:{
    title:'Keep the piston inside its limits',
    brief:'At a 300 K sink, deliver at least 80 J per cycle at 42% efficiency or better. Limit peak pressure to 220 kPa absolute, maximum volume to 2.40 L and heat recovery to 95%.',
    twist:'The sink warms to 350 K. A longer stroke allows 2.70 L. Deliver at least 90 J per cycle at 41% efficiency or better. Keep the pressure and recovery limits.',
    answer:{recovery:90},
    alternate:{hot:625,cold:350,ratio:2.25,recovery:95},
    review:'At 600 K with a 2 to 1 expansion and 90% recovery, I get 86.45 J, 42.36% efficiency and 207.86 kPa peak. With the warmer sink I choose 625 K, ratio 2.25 and 95% recovery. That gives 92.71 J, 41.21% and 216.52 kPa. I would test how much heat the store actually returns at operating speed.',
    tradeoff:'Lowering the first hot side to 595 K brings peak pressure down to 206.13 kPa. Efficiency just clears the target at 42.06%. With the warm sink, raising the hot side to 630 K gives 94.39 J per cycle, but peak pressure reaches 218.25 kPa.',
    check:(v,twist)=>{
      if(v.cold!==(twist?350:300))return {pass:false,reason:twist?'Use the 350 K sink.':'Restore the 300 K sink.'}
      if(v.ratio>(twist?2.25:2)+1e-9)return {pass:false,reason:'Multiply the minimum 1.20 L by the expansion ratio and check the stroke allowance.'}
      if(v.recovery>95)return {pass:false,reason:'The available regenerator recovers no more than 95% of the constant-volume heat.'}
      const z=pistonCycle({...v,recovery:v.recovery/100})
      if(transitionGap(z.peak,220e3)>0)return {pass:false,reason:'The hot gas reaches its highest pressure before expansion begins. Lower the hot temperature.'}
      if(transitionGap(z.work,twist?90:80)<0)return {pass:false,reason:'The loop area is too small. Recovery alone leaves that area unchanged.'}
      if(transitionGap(z.efficiency,twist?.41:.42)<0)return {pass:false,reason:'The work target is met. Compare the hot-side heat demand with the amount returned from storage.'}
      return {pass:true,reason:`Net work is ${fmt(z.work,4)} J per cycle at ${fmt(100*z.efficiency,4)}% efficiency. Peak pressure is ${fmt(z.peak/1000,3)} kPa absolute.`}
    }
  }
})
export default [piston,paths,books,cycle]
