import { convection, cooling, finite, nonnegative, positive, radiation, range, stefanBoltzmann, transitionGap } from './physics'
import { control,eq,fmt,lerp,metric,plot,level,eventGrid,pointSeries,preset,rig,select,series,source } from './factory'
import { contactDrawing, convectionDrawing, exchangeDrawing, transientDrawing } from './enclosure'
import type { Point,Values } from './types'

const heatRef=source('OpenStax University Physics II, heat transfer mechanisms','https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer')
const finRef=source('MIT Unified Engineering, heat transfer from a fin','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node128.html')
const thermal=source('MIT Unified Engineering, thermal resistance circuits','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node118.html')
const emissivityRef=source('MIT Unified Engineering, Kirchhoff’s law and real bodies','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node135.html')
const sinkRef=source('MIT 6.622, thermal modeling and heat sinking','https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/mit6_622_s23_lec16_hand.pdf')
const C=60,panelArea=.02
const area=(fins:number,efficiency=.8)=>panelArea+nonnegative(fins)*range(efficiency)/1e4
// Retain the original Celsius interval near equilibrium. Converting two
// adjacent values to kelvins first can make even the sign disappear.
function exchange(emissivity:number,A:number,surface:number,walls:number){
  const k=surface+273.15,w=walls+273.15,difference=surface-walls
  const net=radiation(emissivity,A,k,w)
  if(!emissivity||!difference)return 0
  if(Math.abs(difference)>Math.sqrt(Number.EPSILON)*Math.max(k,w))return net
  return emissivity*stefanBoltzmann*A*difference*(k+w)*(k*k+w*w)
}
// Older saved settings can differ by conversion roundoff. Apply that
// allowance only to the brief's fixed settings, never to a heat flux.
const offSetting=(T:number,target:number)=>transitionGap(T,target,T+273.15)
const coefficient=control('h','Film coefficient h','W/(m²·K)',5,60,.5)
const extraArea=control('fins','Total fin area','cm²',0,800,25)
const air=control('ambient','Ambient','°C',-10,45,1)
const power=control('power','Dissipation','W',0,30,1)
const finish=control('emissivity','Emissivity','',0,1,.05)

export function contactPad({area,thickness,k,contact}:Values) {
  const bulk=positive(thickness)/1e3/(positive(k)*positive(area)/1e4)
  return {bulk,total:bulk+nonnegative(contact)}
}
/** One body, heat capacity in J/K and convection conductance in W/K. */
export function enclosureParameters(v:Values) {
  const conductance=positive(v.h)*area(v.fins)
  return {capacity:C,conductance,tau:C/conductance}
}
export function heatLoss(v:Values,T:number) {
  const A=area(v.fins),air=convection(v.h,A,T,v.ambient),rays=exchange(v.emissivity,panelArea,T,v.ambient)
  const input=nonnegative(v.power),out=air+rays
  // The closed-form step uses this same equilibrium. Subtracting 20 from
  // 20.1 can otherwise suggest a cooling trend at a constant temperature.
  if(input>0&&T>v.ambient&&!v.emissivity&&v.h>0&&T===v.ambient+input/(v.h*A))
    return {air:input,rays,net:0}
  return {air,rays,net:transitionGap(input,out)}
}
/** For nonnegative input, the steady temperature lies between ambient and
 * the convection-only solution. Outward heat rises strictly across this
 * interval. Solve the balance separately from the finite-duration run. */
function equilibrium(v:Values) {
  let lower=v.ambient,upper=lower+v.power/(v.h*area(v.fins))
  if(!v.power||!v.emissivity)return upper
  for(let i=0;i<48;i++){
    const T=(lower+upper)/2,net=heatLoss(v,T).net
    if(net===0)return T
    if(net>0)lower=T
    else upper=T
  }
  return (lower+upper)/2
}
/** Exact linear step or a step-doubled fourth-order integration of nonlinear radiation.
 * Restrict integration to the lab's 300 s experiment and compare order-four estimates.
 */
export function advanceThermal(v:Values,T:number,seconds:number) {
  nonnegative(seconds)
  if(seconds>300)throw new RangeError('Maximum thermal run is 300 seconds.')
  const {conductance:UA,tau}=enclosureParameters(v)
  positive(T+273.15)
  positive(v.ambient+273.15)
  const e=range(v.emissivity)
  if(heatLoss(v,T).net===0||seconds===0)return T
  if(e===0)return cooling(T,v.ambient+v.power/UA,seconds,tau)
  const rate=(x:number)=>heatLoss(v,x).net/C
  const step=(x:number,h:number)=>{
    const a=rate(x),b=rate(x+h*a/2),c=rate(x+h*b/2),d=rate(x+h*c)
    return finite(x+h*(a+2*b+2*c+d)/6)
  }
  const n=Math.ceil(seconds/.8)||1,h=seconds/n
  let value=T
  for(let i=0;i<n;i++) {
    const one=step(value,h),two=step(step(value,h*.5),h*.5)
    if(Math.abs(one-two)>1e-5)throw new RangeError('Thermal integration failed the refinement check.')
    value=two
  }
  return value
}
export function heatTrace(v:Values):Point[] {
  range(v.duration,0,300)
  const points:Point[]=[[0,v.start]]
  let temp=v.start
  for(let i=1;i<=60;i++){
    temp=advanceThermal(v,temp,v.duration/60)
    points.push([v.duration*i/60,temp])
  }
  return points
}
const simulatedH=24
function fitError(estimate:Point[],reference:Point[]) {
  return Math.sqrt(estimate.reduce((s,[,y],i)=>s+(y-reference[i][1])**2,0)/estimate.length)
}

/** For nonnegative excess, increasing h can only lower the temperature
 * at each observation time. For an unpowered cold start the ordering is
 * reversed. In either case the largest RMS error is at a control limit.
 * A powered cold start can cross ambient, so report tested endpoints only. */
function fitFeedback(v:Values,reference:Point[],error:number){
  const fits=(e:number)=>transitionGap(e,.5,Math.max(Math.abs(v.start),Math.abs(v.ambient)))<=0
  const initial=v.start-v.ambient
  if(!fits(error)){
    if(!initial)return 'Both curves start at the same heating rate, P/C. Compare their later temperatures. A larger h limits the rise.'
    if(initial<0)return 'Air initially heats the colder case. A larger h makes the first rise steeper. Compare the first samples with the target.'
    return 'The warm case initially loses heat to air. A larger h sends more power out and reduces the initial temperature slope.'
  }
  const endFits=(h:number)=>h===v.h||fits(fitError(heatTrace({...v,h}),reference))
  const {min,max}=coefficient
  if(endFits(min)&&endFits(max)){
    const result=v.power&&initial<0?
      `Both ${min} and ${max} W/(m²·K) fit within 0.50 K RMS. A powered case can cross air temperature, so check intermediate settings separately.`:
      `Every h from ${min} to ${max} W/(m²·K) fits within 0.50 K RMS. The two limiting curves bracket all the others in this run.`
    return result+' To distinguish the coefficients, try a 60 s cooldown from 80 °C in 20 °C air with power off.'
  }
  return 'The full curve fits within 0.50 K RMS. Check that area and heat capacity were independently known.'
}

const conduction=rig({
  id:'11-01',assembly:true,title:'A thin pad under the heat sink',
  question:'Would twice the conductivity cut the temperature rise in half if the joint is poorly seated?',
  instruction:'Reduce joint resistance from 0.50 K/W to zero. Compare the joint and pad temperature drops. Where does the remaining rise come from?',
  controls:[control('contact','Joint resistance','K/W',0,1.5,.05),control('thickness','Pad thickness','mm',.5,5,.1),control('k','Pad conductivity','W/(m·K)',.5,10,.1),control('area','Contact area','cm²',50,200,5),power,control('sink','Sink base','°C',10,60,1)],
  defaults:{contact:.5,thickness:2,k:.8,area:100,power:20,sink:35},
  presets:[preset('Poor fit',{contact:1.2}),preset('Perfect contact',{contact:0}),preset('Twice k',{k:1.6})],
  assumptions:'One-dimensional steady conduction from electronics through a pad and a lumped interface to a fixed sink. All heat takes this path. The joint value is total K/W at the selected area. The layer thickness is exaggerated.',
  limit:'A small chip on a large plate has spreading resistance. Contact pressure, roughness and area can change the actual contact resistance.',
  sign:'Power is positive toward the sink. Drops are upstream minus downstream. Each frame is a separate steady power setting, not a transient.',
  sources:[heatRef,thermal,sinkRef],
  formula:eq`T_s-T_b=\dot Q\left(\frac{L}{kA}+R_c\right)`,
  symbols:'Tₛ is source temperature and Tᵦ sink base in °C. Heat rate Q̇ is in W. L is thickness in m, A in m², conductivity k in W/(m·K) and joint R꜀ in K/W.',
  derive:'The same watts cross each layer at steady state. Multiply the heat rate by each thermal resistance to get its temperature drop, then add the drops along the path.',
  counterexample:'Even an infinitely conductive pad leaves a rise of heat rate times contact resistance. A parallel metal bridge would break the equal-flow assumption.',
  solve:(v,t)=>{
    const {bulk,total}=contactPad(v),q=v.power*t,T=v.sink+total*q
    const balance=transitionGap(v.contact,bulk)
    return {
      metrics:[metric('source','Source','°C',T),metric('bulk','Pad resistance','K/W',bulk,4),metric('joint','Joint drop','K',q*v.contact),metric('pad','Pad drop','K',q*bulk),metric('power','Heat flow','W',q)],
      plots:[plot('Temperature along the path','Path station','','Temperature','°C',[pointSeries('0 source · 1 seam · 2 sink',[[0,T],[1,T-q*bulk],[1,v.sink],[2,v.sink]])]),plot('Reseating the interface','Contact resistance','K/W','Source','°C',[series('Source',0,1.5,z=>v.sink+q*(bulk+z))],v.contact)],
      description:`${fmt(q)} W travels from the ${fmt(T)} °C source to a ${fmt(v.sink)} °C sink. The pad takes ${fmt(q*bulk)} K of the drop and the contact takes ${fmt(q*v.contact)} K.`,
      feedback:!q?'Without heat flow there is no drop across either resistance.':
        balance===0?'The pad and joint have equal resistance. The same heat rate crosses each, so each accounts for half the temperature rise.':
        balance>0?'The larger drop is in the joint. Better bulk conductivity leaves the contact penalty intact.':
        v.contact===0?'With the interface penalty removed, doubling conductivity halves the entire rise.':
        'The larger drop is in the pad. A thinner layer shortens the conduction path.'
    }
  },
  paint:(p,v,t,{baseline})=>{
    const {bulk,total}=contactPad(v)
    contactDrawing(p,v,v.power*t,bulk,total,baseline?{q:baseline.power*t,bulk:contactPad(baseline).bulk,contact:baseline.contact}:undefined)
  }
})
const convectionRig=rig({
  id:'11-02',assembly:true,title:'A quiet cooling fan',
  question:'Can extra fin area replace a stronger airflow? Count how much surface really participates.',
  instruction:'Double the film coefficient from 20 to 40 W/(m²·K). Compare the base temperature and its rise above air. Which reading falls by half?',
  controls:[coefficient,extraArea,control('efficiency','Fin efficiency','',.1,1,.05),power,air],
  defaults:{h:20,fins:500,efficiency:.8,power:20,ambient:25},
  presets:[preset('Bare panel',{fins:0}),preset('Double airflow coefficient',{h:40}),preset('Lossy fins',{efficiency:.4})],
  assumptions:'Steady heat leaves a 200 cm² exposed base and added fins only by convection to uniform air. Prescribed mean h and efficiency. Each frame is an independent power setting. The fan illustrates flow, with no speed calibration.',
  limit:'Packing fins into a narrow gap can choke flow, changing h. Fin efficiency also depends on h, geometry and material. A hot surface may radiate appreciable heat to the room.',
  sign:'Positive power leaves the module. The temperature difference is surface minus air. Increasing h represents stronger convection.',
  sources:[heatRef,finRef,source('BYU ME 340, fin performance and overall resistance','https://www.et.byu.edu/~vps/ME340/TABLES/3.6.3.pdf')],
  formula:eq`A_{\rm eff}=A_b+\eta A_f,\quad T_s=T_\infty+\frac{P}{h A_{\rm eff}}`,
  symbols:'Exposed base Aᵦ and added fin area A𝒻 in m². Fin efficiency η is dimensionless. h is in W/(m²·K). Input P in W. T∞ is ambient air in °C.',
  derive:'Imagine every fin at its base temperature. That overestimates its heat transfer. Multiply fin area by efficiency to recover actual heat flow at the same base-to-air difference. The exposed base is counted once.',
  counterexample:'An ambient-temperature fin tip contributes nearly no local convection even if you can see a large physical area.',
  solve:(v,t)=>{
    const q=v.power*t,A=area(v.fins,v.efficiency),rise=q/(v.h*A)
    const black=v.fins?0:radiation(1,panelArea,v.ambient+rise+273.15,v.ambient+273.15)
    return {
      metrics:[metric('source','Base temperature','°C',v.ambient+rise),metric('effective','Effective area','cm²',A*1e4,1),metric('rise','Rise over air','K',rise),metric('fins','Heat through fins','W',q-convection(v.h,panelArea,rise,0)),metric('conductance','Conductance','W/K',v.h*A,3)],
      plots:[plot('A larger exchange surface','Film coefficient','W/(m²·K)','Base','°C',[series('With fins',5,60,h=>v.ambient+q/(h*A)),series('Bare panel',5,60,h=>v.ambient+q/(h*panelArea))],v.h)],
      description:`Effective area is ${fmt(A*1e4)} cm². At ${fmt(v.h)} W per square meter kelvin and ${fmt(q)} W, the base reaches ${fmt(v.ambient+rise)} °C.`,
      feedback:!q?'With zero input the steady surface reaches air temperature.':
        black>=q?`This model counts convection alone. At this temperature a black 200 cm² panel facing walls at air temperature would also radiate ${black<.005?black.toExponential(2):fmt(black)} W net, at least the entire input. Check the finish and solve both paths together.`:
        !v.fins?'The bare base is the only heat path in this model. Adding surface reduces the required temperature rise.':`The fins add ${fmt(v.efficiency*v.fins)} cm² of equivalent area. The same heat now needs ${fmt(rise)} K of driving difference.`
    }
  },
  paint:(p,v,t,{baseline})=>{
    const A=area(v.fins,v.efficiency),q=t*v.power,temp=v.ambient+q/(v.h*A)
    convectionDrawing(p,v,q,A,temp,t,baseline)
  }
})
const radiating=rig({
  id:'11-03',assembly:true,title:'The finish that trades heat',
  question:'Does higher emissivity always increase the net heat leaving the case?',
  instruction:'Start with an 80 °C case facing a 25 °C wall. Lower emissivity from 0.90 to 0.30. Compare emitted and absorbed power. Show all controls to test the hot hood.',
  controls:[finish,control('surface','Case temperature','°C',0,140,1),control('surroundings','Wall temperature','°C',-25,120,1),control('area','Exposed area','cm²',50,500,10)],
  defaults:{emissivity:.9,surface:80,surroundings:25,area:200},
  presets:[preset('Polished surface',{emissivity:.1}),preset('Hot wall',{surroundings:105}),preset('Equilibrium',{surface:25})],
  assumptions:'A diffuse gray surface sees a much larger black enclosure with view factor 1. Thermal absorptivity equals emissivity. Prescribed uniform temperatures. Playback sweeps the case from wall temperature to the setpoint.',
  limit:'Two small facing plates need view factors and reflections. Visible color alone does not specify infrared emissivity.',
  sign:'Net positive means heat leaves the case. The fourth powers use absolute kelvin temperatures. Incoming power here means absorbed radiation.',
  sources:[heatRef,source('MIT Unified Engineering, ideal radiators','https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node134.html'),emissivityRef],
  formula:eq`\dot Q=\varepsilon\sigma A(T_s^4-T_w^4)`,
  symbols:'ε is emissivity. σ = 5.670374419 × 10⁻⁸ W/(m²·K⁴). Area A in m². Surface Tₛ and wall T𝓌 in K are each entered in °C plus 273.15. Heat rate in W.',
  derive:'Subtract two exchanges. The case emits in proportion to its absolute temperature to the fourth power. It absorbs the same fraction of black enclosure radiation at the wall temperature. Equal temperatures cancel exactly.',
  counterexample:'At a colder case, increasing emissivity increases absorbed net power. A coating helps a hot emitter but can hurt a cold receiver.',
  solve:(v,t)=>{
    const Ts=t===1?v.surface:lerp(v.surroundings,v.surface,t),A=v.area/1e4,k=Ts+273.15,w=v.surroundings+273.15
    const emit=radiation(v.emissivity,A,k,0),absorb=radiation(v.emissivity,A,w,0),net=exchange(v.emissivity,A,Ts,v.surroundings)
    const balance=eventGrid(-25,140,40,v.surroundings,'Wall temperature')
    return {
      metrics:[metric('net','Net outward','W',net,3),metric('emit','Emitted','W',emit,3),metric('absorb','Absorbed','W',absorb,3),metric('Ts','Case','K',k),metric('Tw','Wall','K',w)],
      plots:[{...plot('Thermal radiation exchange','Case temperature','°C','Net heat','W',[
        balance.trace('Current finish',z=>exchange(v.emissivity,A,z,v.surroundings)),
        balance.trace('Black surface',z=>exchange(1,A,z,v.surroundings))
      ],Ts),landmark:balance.landmark}],
      description:`A case at ${fmt(k)} K inside a ${fmt(w)} K enclosure emits ${fmt(emit)} W and absorbs ${fmt(absorb)} W. Net outward exchange is ${fmt(net)} W.`,
      feedback:v.emissivity===0?'An ideal perfectly reflecting finish neither absorbs nor emits in this gray model.':Ts===v.surroundings?'Equal temperatures balance the two rates. Both directions still carry radiation.':net<0?'The enclosure is hotter. This finish now delivers heat to the case.':'The case is hotter. A higher emissivity increases the net radiative loss at these fixed temperatures.'
    }
  },
  paint:(p,v,t)=>{
    const temp=lerp(v.surroundings,v.surface,t),A=v.area/1e4,k=temp+273.15,w=v.surroundings+273.15
    const emit=radiation(v.emissivity,A,k,0),absorb=radiation(v.emissivity,A,w,0)

    exchangeDrawing(p,v,k,w,emit,absorb,t)
  }
})

export const coolingRig=rig({
  id:'11-04',assembly:true,title:'The cooldown fingerprint',
  question:'After one time constant, has the camera lost half its temperature excess, all of it, or something else?',
  instruction:'Run once with h = 20 and once with h = 40 W/(m²·K). At 60 s compare the remaining temperature excess above 20 °C air and the convection time.',
  controls:[coefficient,extraArea,finish,power,air,control('start','Initial case','°C',10,120,1),control('duration','Record length','s',10,300,5),select('trace','Simulated reference','Hidden','Show fit target')],
  defaults:{h:20,fins:375,emissivity:0,power:0,ambient:20,start:80,duration:60,trace:0},duration:7,
  presets:[preset('One time constant',{}),preset('Fit the decay',{trace:1,h:12}),preset('Warm studio',{start:35,ambient:35,duration:180,power:20,h:12,fins:375,emissivity:.1}),preset('Zero excess',{start:20})],
  assumptions:'One uniform thermal node, C = 60 J/K, constant power, h and surroundings. The 200 cm² case radiates to a large black enclosure at air temperature. Convection also sees fins at efficiency 0.80. Omit heat storage and radiation by the fins alone. The simulated fit target uses a hidden h. Changing any other test input regenerates both traces at the new settings.',
  limit:'Internal temperature gradients or changing flow can defeat this fit. Check a small Biot number, often below 0.1 for a lumped estimate. Radiation makes the exact decay nonlinear.',
  sign:'Heat losses are positive outward. Stored power is input minus both losses. The steady temperature assumes these settings continue until the losses balance the input. The quoted time constant includes convection only. Fit error is the root-mean-square difference at 61 sample times.',
  sources:[heatRef,finRef,emissivityRef,source('BYU ME 340, lumped capacitance and Biot number','https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf')],
  formula:eq`C\frac{dT}{dt}=P-hA_{\rm eff}(T-T_a)-\varepsilon\sigma A_b(T^4-T_a^4),\quad \tau_c=\frac{C}{h A_{\rm eff}}`,
  symbols:'C in J/K, input P in W, t in s, h in W/(m²·K), Aₑff = Aᵦ + 0.8 A𝒻 in m². Use K for radiation. σ is the Stefan–Boltzmann constant. With no power or radiation, T = Tₐ + (T₀ − Tₐ) exp(−t/τ꜀).',
  derive:'Energy stored changes by net power times a small interval. With only convection, the slope of excess temperature is proportional to its negative value. Each time constant leaves 1/e of the excess. For radiation we integrate the balance and check against smaller time steps.',
  counterexample:'An unpowered case at air temperature stays there for every h. A powered case can hold steady above ambient. Its temperature rise and known heat input can reveal the conductance if other heat paths are accounted for.',
  solve:(v,t)=>{
    const seconds=t*v.duration,temp=advanceThermal(v,v.start,seconds),loss=heatLoss(v,temp)
    const estimate=heatTrace(v),reference=v.trace?heatTrace({...v,h:simulatedH}):null
    const {tau:tauC}=enclosureParameters(v),error=reference?fitError(estimate,reference):0
    const rate=Math.abs(loss.net)
    const storage=rate===0?'Stored energy is steady at this instant.':
      `Stored energy is ${loss.net>0?'increasing':'decreasing'} at ${rate<.005?'less than 0.005':fmt(rate)} W.`
    return {
      metrics:[metric('T','Temperature','°C',temp),metric('time','Elapsed','s',seconds),metric('tau','Convection time','s',tauC),metric('air','Convection out','W',loss.air),metric('radiation','Radiation out','W',loss.rays),metric('net','Stored power','W',loss.net),...(reference?[metric('error','Fit error','K',error,3)]:[]),
        metric('steady','Steady temperature','°C',equilibrium(v))],
      plots:[plot('Temperature history','Time','s','Case','°C',[pointSeries('Model',estimate),...(reference?[pointSeries('Simulated target',reference)]:[]),level('Ambient',v.ambient)],seconds)],
      description:`At ${fmt(seconds)} s the case is at ${fmt(temp)} °C. ${storage}${reference?' The full simulated trace differs by '+fmt(error,3)+' K RMS.':''}`,
      feedback:!v.power&&v.start===v.ambient?'The case stays at air temperature for every h. Start warmer or cooler before fitting the coefficient.':
        reference?fitFeedback(v,reference,error):
        v.power&&heatLoss(v,v.start).net===0?'The case starts in powered equilibrium. Subtract net radiation from the input power, then divide by the rise above air temperature to recover convection conductance in W/K.':
        v.emissivity?'The radiative term changes with absolute temperature. The convection time alone no longer predicts the whole curve.':
        v.power?'A powered node approaches air temperature plus P divided by hA. It can warm or cool toward that value.':
        `After ${fmt(tauC)} s, about 37% of the original temperature difference remains.`
    }
  },
  paint:(p,v,t,{baseline})=>{
    const end=t*v.duration,temp=advanceThermal(v,v.start,end),points=heatTrace(v)
    const ref=v.trace?heatTrace({...v,h:simulatedH}):null
    const prior=baseline?heatTrace(baseline).filter(([x])=>x<=v.duration):[]
    transientDrawing(p,v,temp,end,points,ref,prior,ref?fitError(points,ref):0)
  },
  challenge:{
    title:'Calibrate, then cool',
    brief:'Load “Fit the decay”. Keep the 80 °C start, 20 °C air, 60 s record, 375 cm² fins, zero radiation and zero power. Fit h to the simulated target within 0.50 K RMS.',
    twist:'Load “Warm studio”. Run at 20 W for 180 s starting at 35 °C in 35 °C air. Keep the final case at or below 54 °C with h ≤ 16 W/(m²·K) and no more than 500 cm² of fins. You may change the finish.',
    answer:{h:24,trace:1},
    alternate:{h:15,fins:500,emissivity:.9,power:20,ambient:35,start:35,duration:180},
    review:'A fitted h of 24 W/(m²·K) reproduces the target with known area and capacity. In the studio I use 500 cm² of fins, h = 15 and ε = 0.90. The computed case reaches 53.54 °C after 180 s. That passes a timed test only. I would check internal gradients and run to steady operation.',
    tradeoff:'A coefficient of 23.5 W/(m²·K) also fits the first record, with 0.376 K RMS error. The tolerance admits several estimates. In the studio, using the full 16 W/(m²·K) lowers the 180 s reading to 52.66 °C and leaves no further increase available under the brief.',
    check:(v,twist)=>{
      if(!twist) {
        if(!v.trace||offSetting(v.start,80)||offSetting(v.ambient,20)||transitionGap(v.duration,60)||transitionGap(v.fins,375)||v.emissivity||v.power)
          return {pass:false,reason:'Choose “Fit the decay” and vary only h.'}
        const error=fitError(heatTrace(v),heatTrace({...v,h:simulatedH}))
        const pass=transitionGap(error,.5,80)<=0
        return {pass,reason:pass?`The 61 samples differ by ${fmt(error,3)} K RMS.`:'Focus on the early slope. Does your model remove too much heat or too little?'}
      }
      if(offSetting(v.start,35)||offSetting(v.ambient,35)||transitionGap(v.duration,180)||transitionGap(v.power,20))
        return {pass:false,reason:'Restore “Warm studio” with a 35 °C start and air, 20 W input and 180 s duration.'}
      if(transitionGap(v.h,16)>0||transitionGap(v.fins,500)>0)return {pass:false,reason:'Stay at or below both the airflow coefficient and fin area limits.'}
      const T=advanceThermal(v,35,180)
      if(T>54)return {pass:false,reason:'Above the limit. Try the remaining fin allowance or an outer surface that radiates more effectively.'}
      const later=transitionGap(equilibrium(v),54)>0?
        'The case is still warming and will exceed 54 °C if these settings continue.':
        'The modeled steady temperature is also within the limit. Check internal temperatures separately.'
      return {pass:true,reason:`The model reaches ${fmt(T)} °C after 180 s. ${later}`}
    }
  }
})

export default [conduction,convectionRig,radiating,coolingRig]
