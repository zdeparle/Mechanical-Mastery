import { darcyFactor, finite, gravity as g, nonnegative, positive, pressure, pumpIntersection, range, transitionGap } from './physics'
import { control, eq, fmt, rig, metric, plot, level, eventGrid, pointSeries, preset, series, source } from './factory'
import { drawPressure, drawFlow } from './fluids-bench'
import { drawLift, drawLoop } from './fluids-pump'
import type { Values } from './types'

export { colebrook } from './physics'

const book='https://openstax.org/books/university-physics-volume-1/pages/'
const water=source('OpenStax University Physics I, fluids and pressure',book+'14-1-fluids-density-and-pressure')
const continuity=source('OpenStax University Physics I, fluid dynamics',book+'14-5-fluid-dynamics')
const bernoulli=source('OpenStax University Physics I, Bernoulli’s equation',book+'14-6-bernoullis-equation')
const losses=source('Purdue ME 309, pipe systems and head losses','https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_PipeSystems_LectureNotes.pdf')
const friction=source('Penn State ME 320, Moody chart and Colebrook equation','https://www.me.psu.edu/cimbala/me320web_Spring_2015/Lectures/Tablet_PC_notes/ME320_Lecture_21.pdf')
const pump=source('Purdue ME 308, pump operating point','https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/Pumps_OperatingPoint_Reading.pdf')
const conversion=60000 // m³/s to L/min
const rho=1000
const flow=control('flow','Supply flow','L/min',0,24,.5)
const area=(mm:number)=>Math.PI*(positive(mm)/1000)**2/4

export function depthProbe(v:Values,t=1){
  const depth=nonnegative(v.depth)*range(t)
  const column=pressure(v.density,g,depth)
  const gauge=transitionGap(column,-finite(v.cover)*1000),absolute=101325+gauge
  if(absolute<=0)throw new RangeError('The reservoir state would require nonpositive absolute pressure.')
  return {depth,column,gauge,absolute,head:gauge/(v.density*g)}
}
const reservoir=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawPressure(p,v,depthProbe(v,t),baseline&&depthProbe(baseline,t)),
  id:'10-01',title:'A pressure tap below the lid',
  question:'The tap reads 20 kPa above the room. Does that put it two meters below the surface?',
  instruction:'Lower the tap from 1 to 2 m below the surface. Compare gauge pressure and the liquid contribution at each depth.',
  controls:[control('depth','Depth below surface','m',0,5,.05),control('cover','Cover gauge pressure','kPa',-10,40,.5),control('density','Liquid density','kg/m³',750,1200,5)],
  defaults:{depth:2,cover:0,density:1000},
  presets:[preset('Pressurized cover',{cover:10}),preset('Lower density',{density:800}),preset('Shallow vacuum',{cover:-10,depth:.2})],
  assumptions:'Static liquid of uniform density in Earth gravity, 9.81 m/s². Room pressure is 101.325 kPa absolute. Gas pressure is uniform over the surface. The tap measures local static pressure.',
  sign:'Depth increases downward. Gauge pressure is relative to the room. Pressure head is the full gauge pressure divided by the liquid’s specific weight.',
  limit:'Flow speed, acceleration, strong density stratification or a moving reference frame change the relation between two taps.',
  sources:[water],
  formula:eq`p_g=p_{g,0}+\rho gh,\qquad h_p=\frac{p_g}{\rho g}`,
  symbols:'Pressure p in Pa, density ρ in kg/m³, g in m/s², depth h and gauge pressure head hₚ in m of the selected liquid.',
  derive:'Balance a thin vertical liquid column. The difference between bottom and top pressure, times area, supports the column weight. Its area cancels. Gas pressure at the top adds the same offset to every depth.',
  counterexample:'A sealed tank can have a nonzero gauge reading at the free surface. Setting depth equal to the full pressure head would then count the gas pressure as extra liquid.',
  solve:(v,t)=>{
    const z=depthProbe(v,t)
    return {
      metrics:[metric('gauge','Gauge pressure','kPa',z.gauge/1000,4),metric('column','Liquid contribution','kPa',z.column/1000,4),metric('head','Gauge pressure head','m',z.head,4),metric('absolute','Absolute pressure','kPa',z.absolute/1000,4),metric('depth','Tap depth','m',z.depth,4)],
      plots:[plot('Pressure down the tank','Depth','m','Gauge pressure','kPa',[series('Selected cover',0,5,depth=>depthProbe({...v,depth}).gauge/1000),series('Vented',0,5,h=>v.density*g*h/1000)],z.depth)],
      description:`At ${fmt(z.depth,4)} m below the surface, the liquid adds ${fmt(z.column/1000,4)} kPa. The tap reads ${fmt(z.gauge/1000,4)} kPa gauge and ${fmt(z.absolute/1000,4)} kPa absolute.`,
      feedback:z.depth===0?'At the surface, the liquid contributes no pressure. The tap reads the cover pressure for every liquid density.':
        z.gauge===0?'The liquid column balances the pressure deficit at the surface. The tap reads zero gauge and 101.325 kPa absolute.':
        z.gauge<0?'The room pressure is higher than the tap pressure. Add atmospheric pressure before using an absolute scale.':v.cover?'The gas has shifted every tap reading. Subtract the surface reading before inferring depth.':'With the lid vented, gauge pressure head equals depth. Changing density changes the pressure for that same depth.'
    }
  }
})

/** Controlled split on an incompressible circuit. It deliberately makes no
 * pressure prediction. Branch bores change velocity at fixed flow settings.
 */
export function flowSplit(v:Values,t=1){
  const supply=nonnegative(v.flow)*range(t)/conversion
  const A=supply*range(v.share/100),B=supply-A
  return {supply,A,B,a:A/area(v.boreA),b:B/area(v.boreB),mass:rho*supply}
}
const manifold=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawFlow(p,v,flowSplit(v,t),flowSplit(v),baseline&&flowSplit(baseline,t),baseline&&flowSplit(baseline)),
  id:'10-02',title:'Two hoses, one flow meter',
  question:'Two hoses receive equal flow. Must the coolant move at equal speed in each hose?',
  instruction:'Double the bore of hose A from 8 to 16 mm. Compare both flow rates and mean speeds before and after the change.',
  controls:[control('boreA','Hose A bore','mm',5,24,.5),control('boreB','Hose B bore','mm',5,24,.5),control('share','Metered share to A','%',0,100,1),flow],
  defaults:{boreA:8,boreB:16,share:50,flow:12},
  presets:[preset('Matched hoses',{boreB:8}),preset('Equal velocities',{share:20}),preset('B shut',{share:100})],
  assumptions:'Water density is 1,000 kg/m³. Independent flow controllers impose the two branch rates. No storage or leakage occurs at the junction. Every frame represents steady flow. The indicated velocity is the cross-sectional mean.',
  sign:'Positive flow enters through the common supply and exits through A and B. A share of 100% sends all flow through A.',
  limit:'Without the two flow controllers, area alone cannot determine the split. You need pressure losses and boundary pressures to predict it.',
  sources:[continuity],
  formula:eq`Q=Q_A+Q_B,\qquad \bar v_i=\frac{4Q_i}{\pi D_i^2}`,
  symbols:'Volume flow Q in m³/s, bore D in m and mean velocity in m/s. Divide L/min by 60,000 to obtain m³/s. Multiplying by density gives kg/s.',
  derive:'Each hose passes a volume equal to area times mean velocity times elapsed time. The junction stores no liquid. Cancel the common time and density in the mass balance, then solve each area–velocity relation separately.',
  counterexample:'If both velocities match, a hose of twice the bore carries four times the flow. An equal flow split would need a fourfold velocity difference instead.',
  solve:(v,t)=>{
    const z=flowSplit(v,t),f=(share:number)=>flowSplit({...v,share},t)
    const equalShare=100*v.boreA**2/(v.boreA**2+v.boreB**2)
    return {
      metrics:[metric('A','Flow A','L/min',z.A*conversion,4),metric('B','Flow B','L/min',z.B*conversion,4),metric('a','Mean speed A','m/s',z.a,5),metric('b','Mean speed B','m/s',z.b,5),metric('mass','Total mass flow','kg/s',z.mass,5)],
      plots:[plot('Speed at a controlled split','Share to A','%','Mean speed','m/s',[series('A',0,100,s=>f(s).a),series('B',0,100,s=>f(s).b)],v.share)],
      description:`A receives ${fmt(z.A*conversion,4)} L/min at ${fmt(z.a,5)} m/s. B receives ${fmt(z.B*conversion,4)} L/min at ${fmt(z.b,5)} m/s. Together the hoses pass ${fmt(z.mass,5)} kg/s.`,
      feedback:!z.supply?'There is no supply flow. Both velocities are zero at every split.':transitionGap(v.share,equalShare)===0?'The two velocities agree. Compare the flow ratio with the square of the bore ratio.':`Hose ${z.a>z.b?'A':'B'} carries more volume per unit area each second. Move the split toward the other hose to close the speed gap.`
    }
  }
})

export function pipeLeg(v:Values,t=1) {
  const length=positive(v.length),Q=nonnegative(v.flow)*range(t)/conversion
  const d=positive(v.bore)*1e-3,V=Q/area(v.bore),nu=1e-6
  const {reynolds,transitional,f}=darcyFactor(V*d/nu,v.roughness*1e-6/d)
  const velocityHead=V**2/(2*g)
  const major=f===null?0:f*length/d*velocityHead
  const minor=nonnegative(v.fittings)*velocityHead
  const head=nonnegative(v.lift)+major+minor
  return {Q,V,reynolds,f,transitional,major,minor,head,power:rho*g*Q*head}
}
const line=rig({
  paint:(p,v,t,{baseline})=>drawLift(p,v,pipeLeg(v,t),pipeLeg(v).head,baseline&&pipeLeg(baseline,t),baseline),
  id:'10-03',title:'The pipe to the rinse tank',
  question:'The upper tank sits 2 m above the lower one. Is 2 m of pump head enough to keep water moving?',
  instruction:'Try 0, 6 and 12 L/min of supply flow. Separate the head spent on straight pipe and fittings from the head needed to climb.',
  controls:[flow,control('bore','Internal diameter','mm',6,25,.5),control('length','Pipe length','m',3,12,.5),control('lift','Tank level difference','m',0,2.5,.1),control('roughness','Wall roughness','µm',0,120,5),control('fittings','Total loss coefficient','',1,12,.5)],
  defaults:{flow:12,bore:12,length:6,lift:2,roughness:15,fittings:3},
  presets:[preset('No through-flow',{flow:0}),preset('Wider pipe',{bore:18}),preset('Laminar test',{flow:.5}),preset('Transition',{flow:1.5})],
  assumptions:'Two large vented tanks have negligible surface velocities. Water density is 1,000 kg/m³, kinematic viscosity 10⁻⁶ m²/s and g = 9.81 m/s². One circular pipe, fully developed flow, fittings include entry and discharge. Use Darcy f = 64/Re through 2,300 and Colebrook from 4,000. The intermediate curve is a linear illustration.',
  sign:'Positive lift is uphill. Pump head supplies elevation rise plus dissipation. Hydraulic power is delivered to the water and excludes motor losses.',
  limit:'Transition between laminar and turbulent flow is sensitive to disturbances. Do not use the interpolated factor for sizing. The idealized fitting coefficients are held constant even at low flow.',
  sources:[bernoulli,losses,friction],
  formula:eq`H_p=\Delta z+\left(f\frac{L}{D}+\sum K\right)\frac{V^2}{2g},\quad \mathrm{Re}=\frac{VD}{\nu}`,
  symbols:'Head Hₚ, elevation change Δz, pipe length L and bore D in m. Mean velocity V in m/s, kinematic viscosity ν in m²/s. Darcy factor f and fitting coefficients K are dimensionless.',
  derive:'Use the two free surfaces as endpoints. Both are at room pressure and almost stationary. The pump must supply the elevation change and replace mechanical energy dissipated along the pipe and through fittings. Multiply head by weight flow for hydraulic power.',
  counterexample:'In fully developed laminar flow, Darcy f falls as speed rises. Straight-pipe loss is then proportional to flow, even though the velocity head contains speed squared.',
  solve:(v,t)=>{
    const z=pipeLeg(v,t),current=v.flow*t
    const grid=eventGrid(0,24,96,current,'Current flow')
    // A table can include an uncertain transition row even when the live
    // flow is well inside one regime. Mark every use of the interpolated f.
    const samples=grid.trace('Flow',q=>q).points.map(([q])=>({q,...pipeLeg({...v,flow:q})}))
    const marks=samples.map(s=>s.transitional?'Transition estimate':'')
    const trace=(label:string,key:'head'|'major'|'minor')=>
      pointSeries(label,samples.map(s=>[s.q,s[key]]),key==='minor'?undefined:marks)
    return {
      metrics:[metric('head','Required head','m',z.head,5),metric('major','Straight-pipe loss','m',z.major,5),metric('minor','Fitting loss','m',z.minor,5),metric('Re','Reynolds number','',z.reynolds,1),...(z.f===null?[]:[metric('f','Darcy factor','',z.f,6)]),metric('power','Hydraulic power','W',z.power,4),metric('speed','Mean speed','m/s',z.V,4)],
      plots:[{...plot('Head needed at each flow','Flow','L/min','Head','m',[
        trace('Total','head'),trace('Straight pipe','major'),trace('Fittings','minor'),level('Lift',v.lift)
      ],current,{by:'step',note:'Rows marked “Transition estimate” use an interpolated friction factor between Re = 2,300 and 4,000. Check actual losses before sizing a pump.'}),landmark:grid.landmark}],
      description:`At ${fmt(z.Q*conversion,4)} L/min the pump supplies ${fmt(z.head,5)} m of head. The lift takes ${fmt(v.lift)} m. Pipe and fittings dissipate the remaining ${fmt(z.major+z.minor,5)} m.`,
      feedback:z.f===null?'The stationary water needs no flow power. The head at incipient uphill delivery is just the level difference.':z.transitional?'This flow sits in the uncertain transition range. Compare a smaller laminar case with a larger turbulent case.':z.reynolds<=2300?'Laminar flow makes straight-pipe loss linear in volume flow for this geometry. Compare that with the fitting term.':'A larger bore lowers mean velocity for the same volume flow. It also reduces the length-to-diameter multiplier.',
      warning:z.transitional?'2,300 < Re < 4,000. The factor between the two regimes is illustrative.':undefined
    }
  }
})

/** Closed loop. Coefficients are entered for head in m at rates in L/min.
 * Internally every coefficient multiplies volume flow in m³/s squared.
 */
export function coolant(v:Values,t=1) {
  const n=nonnegative(v.speed)*range(t)/100,b=range(v.bypass/100)
  const scale=conversion**2,a=1/Math.sqrt(positive(v.lossA)*scale),c=1/Math.sqrt(positive(v.lossB)*scale)
  const bypass=b/Math.sqrt(.18*scale)
  const conductance=a+c+bypass
  const common=.015*scale,system=common+1/conductance**2
  const fall=.035*scale,shutoff=12*n*n
  const {flow,head,residual}=pumpIntersection(shutoff,fall,0,system)
  const splitHead=(flow/conductance)**2
  const A=a*Math.sqrt(splitHead),B=c*Math.sqrt(splitHead),diverted=bypass*Math.sqrt(splitHead)
  const power=rho*g*flow*head/.65
  return {A,B,diverted,flow,head,splitHead,commonHead:common*flow**2,power,residual,system,shutoff,fall}
}
const network=rig({
  paint:(p,v,t,{baseline})=>drawLoop(p,v,coolant(v,t),t,baseline&&coolant(baseline,t)),
  id:'10-04',title:'A bypass for two coolers',
  question:'The pump meter rises when the bypass opens. Do the two cooling branches also get more flow?',
  instruction:'Raise bypass conductance from zero to 50%. Compare total flow and each cooler flow at the same pump speed.',
  controls:[control('bypass','Bypass conductance','%',0,100,5),control('speed','Pump speed','% rated',50,110,1),control('lossA','Resistance A','m/(L/min)²',.08,.4,.01),control('lossB','Resistance B','m/(L/min)²',.12,.55,.01)],
  defaults:{speed:100,bypass:0,lossA:.12,lossB:.27},duration:6,
  presets:[preset('Wide open bypass',{bypass:100}),preset('Reduced speed',{speed:80}),preset('Restricted B',{lossB:.36,bypass:25})],
  assumptions:'Steady water flow in a closed loop with no static lift. All branches share the same head drop. In m and L/min, the common resistance is 0.015 and the open bypass resistance 0.18. The bypass control scales conductance. Pump head is 12n² − 0.035Q² for speed fraction n. Use 65% combined efficiency, density 1,000 kg/m³ and g = 9.81 m/s². Replay sweeps speed from zero.',
  sign:'Positive flow leaves the pump, divides into two coolers and a bypass, then rejoins. Head in meters means mechanical energy per unit weight. Input power includes the stated losses.',
  limit:'The quadratic curves are teaching data. Cavitation, minimum stable flow, speed-dependent efficiency and valves with cracking pressure need other models.',
  sources:[pump,losses,continuity],
  formula:eq`Q=\sum_i\sqrt{\Delta H/K_i},\qquad H_p(Q)=K_cQ^2+\Delta H`,
  symbols:'Q is total volume flow. Each branch with resistance Kᵢ sees common branch drop ΔH. K꜀ is the shared pipe coefficient. Convert each m/(L/min)² coefficient by multiplying by 60,000² for use with m³/s.',
  derive:'Each branch flow is proportional to the square root of its head drop. Add those proportionality constants to get combined conductance. Its reciprocal squared is the equivalent branch resistance. Add the common pipe term and find the crossing with the falling pump curve by bisection.',
  counterexample:'A supply that holds branch pressure exactly constant would keep both cooler flows unchanged as a bypass opens. This pump loses head as total flow increases.',
  solve:(v,t)=>{
    const z=coolant(v,t),max=Math.sqrt(z.shutoff/z.fall)*conversion
    const at=(bypass:number)=>coolant({...v,bypass},t)
    // Evaluate both curves independently at the solved operating point.
    // A rounded grid index can make a real intersection look like a mismatch.
    const flow=z.flow*conversion
    const samples=eventGrid(0,max,80,flow,'Operating point')
    const crossing=plot('Pump and system crossing','Total flow','L/min','Head','m',[
      samples.trace('Pump',x=>Math.max(0,z.shutoff-z.fall*(x/conversion)**2)),
      samples.trace('System',x=>z.system*(x/conversion)**2)
    ],flow)
    crossing.landmark=samples.landmark
    return {
      metrics:[metric('A','Cooler A','L/min',z.A*conversion,4),metric('B','Cooler B','L/min',z.B*conversion,4),metric('bypass','Bypass flow','L/min',z.diverted*conversion,4),metric('flow','Total flow','L/min',z.flow*conversion,4),metric('head','Pump head','m',z.head,5),metric('power','Input power','W',z.power,4),metric('branch','Branch drop','m',z.splitHead,5),metric('common','Common line drop','m',z.commonHead,5)],
      plots:[crossing,
        plot('Where the flow goes','Bypass conductance','%','Flow','L/min',[series('A',0,100,b=>at(b).A*conversion),series('B',0,100,b=>at(b).B*conversion),series('Bypass',0,100,b=>at(b).diverted*conversion),series('Pump',0,100,b=>at(b).flow*conversion)],v.bypass)],
      description:`At ${fmt(v.speed*t,3)}% rated speed, pump flow ${fmt(z.flow*conversion,4)} L/min divides into A ${fmt(z.A*conversion,4)}, B ${fmt(z.B*conversion,4)} and bypass ${fmt(z.diverted*conversion,4)} L/min. The shared branch drop is ${fmt(z.splitHead,4)} m.`,
      feedback:!t?'The pump is stopped and there is no static lift. Advance the speed sweep to start circulation.':!v.bypass?'Every liter now passes through a cooler. Open the bypass and watch the branch head as the pump meter climbs.':'The bypass lowers system resistance. Total flow rises along the falling pump curve, and more head goes into the common pipe. Both coolers receive less pressure difference.'
    }
  },
  challenge:{
    title:'Keep both coolers supplied',
    brief:'Keep A at 0.12 and B at 0.27 m/(L/min)². Supply at least 6 L/min to A, 4 L/min to B and 1 L/min through the bypass. Stay at or below 20 W input.',
    twist:'B is partially blocked. Set its resistance to 0.36, keeping A at 0.12. The same three minimum flows apply. You now have up to 28 W.',
    answer:{speed:95,bypass:25},
    alternate:{speed:109,bypass:25,lossB:.36},
    review:'I used 95% speed with 25% bypass conductance. The flows are 6.059, 4.039 and 1.237 L/min at 18.06 W. With the blockage, 109% speed restores 7.153, 4.130 and 1.460 L/min at 27.48 W. I would verify the actual pump curve and the flow through B before relying on the total meter.',
    tradeoff:'One extra speed point on the original loop gives B 4.082 L/min at 18.63 W. With the blockage, easing back to 108% gives B 4.092 L/min at 26.73 W. That saves about 0.75 W and gives up some flow margin.',
    check:(v,twist)=>{
      if(Math.abs(v.lossA-.12)>1e-9||Math.abs(v.lossB-(twist?.36:.27))>1e-9)
        return {pass:false,reason:twist?'Use “Restricted B” and leave both cooler resistances fixed.':'Restore resistance A to 0.12 and B to 0.27.'}
      const z=coolant(v),a=z.A*conversion,b=z.B*conversion,c=z.diverted*conversion
      if(transitionGap(c,1)<0)return {pass:false,reason:'Reserve at least 1 L/min for the bypass. Raise its conductance and recheck both coolers.'}
      if(transitionGap(a,6)<0||transitionGap(b,4)<0)return {pass:false,reason:`Cooler ${transitionGap(b,4)<0?'B needs 4':'A needs 6'} L/min. Reduce excess bypass flow or raise pump speed within the power budget.`}
      if(transitionGap(z.power,twist?28:20)>0)return {pass:false,reason:'The flows pass, but input power is too high. Trim speed while checking the least supplied path.'}
      return {pass:true,reason:`A receives ${fmt(a,4)} L/min, B ${fmt(b,4)} L/min and bypass ${fmt(c,4)} L/min at ${fmt(z.power,4)} W.`}
    }
  }
})
export default [reservoir,manifold,line,network]
