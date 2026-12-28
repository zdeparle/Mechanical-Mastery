import { axial, nonnegative, positive, range, shaft } from './physics'
import { control, eq, fmt, measurementRig, metric, plot, pointSeries, preset, series, source } from './factory'
import type { Point, Values } from './types'

const elasticity=source('OpenStax University Physics I §12.3, stress and strain','https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus')
const tension=source('Roylance, Stress–Strain Curves','https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/01%3A_Tensile_Response_of_Materials/1.04%3A_Stress-Strain_Curves')
const plasticity=source('Roylance, Yield and Plastic Flow','https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/06%3A_Yield_and_Fracture/6.01%3A_Yield_and_Plastic_Flow')
const compatibility=source('Purdue CE 474, equilibrium and compatibility','https://engineering.purdue.edu/~aprakas/CE474/CE474-Ch3-ForceMethod.pdf')
const torsion=source('Engineering LibreTexts, Strength of Materials, torsion','https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/06%3A_Torsion')

export function tensileReadings(force:number,area:number,delta:number,length:number) {
  return {stress:nonnegative(force)/positive(area),strain:nonnegative(delta)/positive(length)}
}
const coupon=measurementRig({
  id:'05-01',title:'Marks on a tensile coupon',
  question:'Two coupons lengthen by the same 0.12 mm. Did the material stretch by the same fraction?',
  instruction:'Keep the extension fixed and double the original gauge length. Then change only the area used to interpret the load cell.',
  controls:[control('gauge','Original gauge length','mm',50,250,5),control('extension','Gauge extension','mm',.01,.6,.01),control('area','Original area','mm²',20,200,5),control('force','Load cell','kN',1,12,.5)],
  defaults:{gauge:100,extension:.12,area:50,force:6},
  presets:[preset('Longer gauge',{gauge:200}),preset('Wider coupon',{area:100}),preset('Same strain',{gauge:200,extension:.24})],
  assumptions:'Interpret a simulated pair of tensile test channels. A uniform coupon carries centered axial tension. The displayed load and extension both ramp from zero to the supplied readings. You control the readings independently.',
  sign:'Pull and elongation are positive. Engineering measures use the original gauge length and original cross section.',
  limit:'These channels alone cannot establish yield, fracture or a material law. Necking makes local stress different from the original-area average.',
  sources:[elasticity,tension],
  formula:eq`\sigma=\frac{F}{A_0},\qquad \epsilon=\frac{\Delta L}{L_0}`,
  symbols:'Use N, m² and m to get stress σ in Pa and strain ε as a fraction. Multiply strain by 100 for percent or by one million for microstrain.',
  derive:'Divide the axial force among equal patches of the original section. Each patch carries its share of the force. For extension, count how many short gauge lengths were laid end to end. A longer gauge accumulates more extension at the same local strain.',
  counterexample:'Widening a specimen and keeping the same load lowers its average stress. If the applied force doubles with the area, the stress instead stays fixed.',
  solve:(v,t)=>{
    const q=tensileReadings(v.force*1e3*t,v.area*1e-6,v.extension*1e-3*t,v.gauge*1e-3)
    return {
      metrics:[metric('stress','Engineering stress','MPa',q.stress/1e6,3),metric('strain','Engineering strain','%',100*q.strain,5),metric('microstrain','Microstrain','µε',q.strain*1e6,2),metric('length','Current gauge','mm',v.gauge+v.extension*t,4),metric('force','Force','N',v.force*1000*t)],
      plots:[plot('Same force, different cuts','Original area','mm²','Stress','MPa',[series('Load cell',20,200,a=>v.force*1000*t/a)],v.area),plot('Same extension, different spans','Gauge length','mm','Strain','%',[series('Gauge',50,250,l=>100*v.extension*t/l)],v.gauge)],
      description:`At ${fmt(v.force*t,4)} kN the original ${fmt(v.area)} mm² section carries ${fmt(q.stress/1e6,3)} MPa. The gauge has extended by ${fmt(t*v.extension,5)} mm over ${fmt(v.gauge)} mm.`,
      feedback:t?`The gauge reading corresponds to ${fmt(q.strain*1e6,2)} microstrain. To keep this strain on a gauge twice as long, the measured extension must double.`:'Both channels start at zero. Advance the loading before comparing the gauges.'
    }
  }
})

/** Monotonic strain command followed by elastic unloading to zero stress.
 * Stress in Pa, dimensionless strain. No reverse yielding or hardening.
 */
export function tensileCycle(E:number,yieldStress:number,peak:number,t:number) {
  const threshold=positive(yieldStress)/positive(E)
  const maxStress=Math.min(yieldStress,E*nonnegative(peak))
  const permanent=Math.max(0,peak-threshold)
  const loading=range(t)<=.5
  const strain=loading?2*t*peak:permanent+2*(1-t)*maxStress/E
  const stress=loading?Math.min(E*strain,yieldStress):2*(1-t)*maxStress
  return {strain,stress,loading,threshold,permanent,maxStress,elastic:stress/E,
    plastic:loading?Math.max(0,strain-threshold):permanent}
}
const recovery=measurementRig({
  id:'05-02',title:'The mark that stays behind',
  question:'The load cell reads zero again. Are the gauge marks back where they started?',
  instruction:'Run one stretch and release. Lower the peak strain until the return line meets the origin. Compare the unloading slopes.',
  controls:[control('peak','Maximum strain','%',.01,.8,.005),control('yield','Yield stress','MPa',100,500,5),control('modulus','Young’s modulus','GPa',50,220,5),control('length','Original length','mm',50,300,10)],
  defaults:{peak:.25,yield:250,modulus:200,length:100},
  presets:[preset('Elastic return',{peak:.08}),preset('First yield',{peak:.125}),preset('Higher yield stress',{yield:400})],
  assumptions:'A prescribed tensile strain rises to its maximum halfway through the replay. Stress grows linearly to yield, then stays constant. The return follows the same elastic modulus down to zero force. No prior strain.',
  sign:'Tension and elongation are positive. Residual strain means the permanent extension per original length after the entire unload.',
  limit:'Real metals can work-harden. Prescribing a force above this ideal plastic plateau would leave no static solution in this model.',
  sources:[tension,plasticity],
  formula:eq`\sigma_{\max}=\min(E\epsilon_{\max},\sigma_y),\quad \epsilon_p=\epsilon_{\max}-\frac{\sigma_{\max}}E`,
  symbols:'Young’s modulus E and yield stress σᵧ enter in Pa. Peak and permanent strain εₚ are fractions in the equations. Readouts show percent.',
  derive:'An elastic line of slope E reaches the yield stress at σᵧ/E. Further extension adds plastic strain without increasing stress in this model. On the way back only the elastic part returns. Subtract its length on the strain axis.',
  counterexample:'A spring with a low modulus can deflect farther than a stiffer spring yet fully recover. The yield strain decides whether a permanent set remains.',
  solve:(v,t)=>{
    const z=tensileCycle(v.modulus*1e9,v.yield*1e6,v.peak/100,t)
    const elasticEnd=Math.min(v.peak,z.threshold*100)
    const curve:Point[]=[[0,0],[elasticEnd,z.maxStress/1e6]]
    if(z.permanent)curve.push([v.peak,v.yield])
    return {
      metrics:[metric('stress','Current stress','MPa',z.stress/1e6,3),metric('strain','Current strain','%',z.strain*100,5),metric('plastic','Plastic strain so far','%',z.plastic*100,5),metric('yield','Yield strain','%',z.threshold*100,5),metric('set','Final extension','mm',z.permanent*v.length,5),metric('peak','Peak stress','MPa',z.maxStress/1e6,3)],
      plots:[plot('Load and release','Strain','%','Stress','MPa',[pointSeries('Loading',curve),pointSeries('Unloading',[[v.peak,z.maxStress/1e6],[100*z.permanent,0]])],100*z.strain)],
      description:`The coupon is ${z.loading?'loading':'unloading'} at ${fmt(z.stress/1e6,3)} MPa. At zero load its gauge will be ${fmt(v.length*(1+z.permanent),5)} mm long.`,
      feedback:z.permanent<1e-12?'The peak reaches at most the first yield point. All extension is recoverable under the stated loading law.':z.loading&&z.plastic===0?'The coupon is still elastic at this instant. Watch the stress as the commanded strain crosses first yield.':`Only ${fmt(z.maxStress/(v.modulus*1e9)*100,5)}% strain recovers from the peak. The rest remains after unloading.`
    }
  }
})

/** A guided plate translates without rotating. Rod B only carries tension
 * after a lost-motion slot has taken up the gap. SI internally.
 */
export function tiePair(v:Values,t=1) {
  const length=positive(v.length)/1000
  const kA=axial(200e9,positive(v.areaA)*1e-6,length),kB=axial(70e9,positive(v.areaB)*1e-6,length)
  const gap=nonnegative(v.slack)/1000,F=nonnegative(v.load)*1000*range(t)
  const threshold=kA*gap,engaged=F>threshold
  const delta=engaged?(F+kB*gap)/(kA+kB):F/kA
  const a=kA*delta,b=engaged?kB*(delta-gap):0
  return {kA,kB,threshold,engaged,delta,a,b}
}
const pair=measurementRig({
  id:'05-03',title:'The tie that takes up slack',
  question:'Two rods hold one guided end plate. When does the second rod start to carry load?',
  instruction:'Increase the pull and watch both rod forces. Close the gap at the second clevis, then compare the force split at the same total load.',
  controls:[control('slack','Slack at B','mm',0,.4,.01),control('load','Total pull','kN',0,10,.1),control('areaA','Area of A','mm²',60,200,5),control('areaB','Area of B','mm²',60,240,5),control('length','Active rod length','mm',300,800,10)],
  defaults:{slack:.05,load:6,areaA:80,areaB:160,length:500},
  presets:[preset('Tight clevis',{slack:0}),preset('Below engagement',{load:1}),preset('Matched stiffnesses',{slack:0,areaA:70,areaB:200})],
  assumptions:'The end plate translates along a frictionless guide that prevents rotation. Two axial ties have equal active lengths. A has E = 200 GPa and no slack. B has E = 70 GPa and a pin slot. Assume elastic response and small extensions.',
  sign:'Tension and plate travel away from the support are positive. Each displayed tie force is a tensile magnitude.',
  limit:'A rotating crosshead would give the ties different endpoint motions. The guide supplies the couple needed for translation here.',
  sources:[compatibility,elasticity],
  formula:eq`k_i=\frac{E_i A_i}{L},\qquad F=k_A\delta+k_B\max(0,\delta-g)`,
  symbols:'Rod stiffness k in N/m, modulus E in Pa, area A in m² and active length L in m. The gap g and common plate motion δ enter in m. Applied force F in N.',
  derive:'Before the pin reaches the slot end, rod A alone stretches. The pull at engagement is its stiffness times the gap. After engagement the extension of B is plate motion less the gap. Add both elastic forces and solve for the common motion.',
  counterexample:'Equal lengths and equal areas do not guarantee equal loads. With zero slack, equal loads require equal axial stiffnesses.',
  solve:(v,t)=>{
    const z=tiePair(v,t),current=v.load*t
    const cuts=[0,...(z.threshold>0&&z.threshold<10000?[z.threshold/1000]:[]),10]
    const line=(key:'a'|'b')=>cuts.map((x):Point=>[x,tiePair({...v,load:x})[key]/1000])
    return {
      metrics:[metric('A','Force in A','kN',z.a/1000,4),metric('B','Force in B','kN',z.b/1000,4),metric('extension','Plate travel','mm',z.delta*1000,5),metric('threshold','Engagement pull','kN',z.threshold/1000,4),metric('kA','Stiffness A','kN/mm',z.kA/1e6,3),metric('kB','Stiffness B','kN/mm',z.kB/1e6,3)],
      plots:[plot('Load shared by two ties','Total pull','kN','Tie force','kN',[pointSeries('A',line('a')),pointSeries('B',line('b'))],current)],
      description:`At ${fmt(current,4)} kN total pull the plate moves ${fmt(z.delta*1000,5)} mm. Rod A carries ${fmt(z.a/1000,4)} kN and B carries ${fmt(z.b/1000,4)} kN.`,
      feedback:!z.engaged?'The pin has taken up at most the free travel. Only A can carry a nonzero force here.':v.slack?`Rod B stretches only ${fmt(z.delta*1000-v.slack,5)} mm. A has been stretching since the pull began.`:'Both rods extend equally. Their force ratio now equals the stiffness ratio.'
    }
  }
})

/** Circular section, uniform material, prismatic gauge length. Bore entered
 * as percent of the outside diameter. Return SI except explicitly named fields.
 */
export function driveShaft(v:Values,t=1) {
  const d=positive(v.outer)*1e-3,ratio=range(v.bore,0,80)/100
  const L=positive(v.length),G=positive(v.modulus)*1e9,T=nonnegative(v.torque)*range(t)
  const solid=shaft(T,L,G,d)
  const reduction=1-ratio**4
  const A=Math.PI*d**2*(1-ratio**2)/4
  const twist=solid.twist/reduction
  return {J:solid.J*reduction,stress:solid.stress/reduction,twist,degrees:twist*180/Math.PI,
    mass:7800*L*A,inner:d*ratio,wall:d*(1-ratio)/2}
}
const twist=measurementRig({
  id:'05-04',title:'The coupling misses its index',
  question:'The shaft passes its shear check. Can the far coupling still turn too little under load?',
  instruction:'Increase outside diameter until the twist stays under 2°. Then bore the center to reduce mass. Keep peak shear below 65 MPa.',
  controls:[control('outer','Outside diameter','mm',14,32,.5),control('bore','Bore as share of OD','%',0,80,5),control('torque','Applied torque','N·m',0,160,5),control('length','Shaft length','m',.4,1.2,.05),control('modulus','Shear modulus','GPa',60,90,1)],
  defaults:{outer:20,bore:0,torque:100,length:.8,modulus:80},
  presets:[preset('Thin wall',{outer:28,bore:75}),preset('Shorter shaft',{length:.4}),preset('Longer drive',{length:1.1,torque:140,outer:30,bore:75})],
  assumptions:'A uniform circular shaft transmits a steadily applied torque. One end is the angle reference. Use small elastic shear strain and a teaching density of 7,800 kg/m³. The 2° twist and 65 MPa shear bounds are exercise criteria.',
  sign:'The input end leads the resisting end. The readouts report angular lag and maximum shear stress as magnitudes. Twist is computed in radians and displayed in degrees.',
  limit:'Keyways, shoulders, fatigue and buckling of a thin wall need additional checks. The linear stress is an elastic trial value, even when it exceeds the exercise limit.',
  sources:[torsion,elasticity],
  formula:eq`J=\frac{\pi(D^4-d^4)}{32},\qquad \tau_{\max}=\frac{TD}{2J},\qquad \phi=\frac{TL}{GJ}`,
  symbols:'Outer diameter D, bore d and length L are in m. Polar moment J in m⁴, torque T in N·m and shear modulus G in Pa give shear stress τ in Pa and angle φ in radians.',
  derive:'A point twice as far from the axis moves twice as far for the same twist. Its shear stress doubles too, and its moment arm doubles. Integrating both effects gives the polar second moment. Removing the core costs less torsional stiffness per unit mass than removing the outside.',
  counterexample:'Halve the shaft length at fixed torque and section. The twist halves, but the maximum shear stress at a cut stays the same.',
  solve:(v,t)=>{
    const z=driveShaft(v,t),stress=z.stress/1e6,rate=(outer:number)=>driveShaft({...v,outer},t)
    return {
      metrics:[metric('stress','Peak shear','MPa',stress,3),metric('twist','Angular lag','°',z.degrees,4),metric('mass','Shaft mass','kg',z.mass,4),metric('wall','Wall thickness','mm',z.wall*1000,3),metric('inner','Bore','mm',z.inner*1000,3),metric('J','Polar moment','mm⁴',z.J*1e12,2)],
      plots:[plot('Separate design limits','Outside diameter','mm','Fraction of limit','',[series('Shear',14,32,d=>rate(d).stress/65e6),series('Twist',14,32,d=>rate(d).degrees/2),pointSeries('Limit',[[14,1],[32,1]])],v.outer),plot('Twist along the shaft','Station','m','Angle','°',[pointSeries('Angular lag',[[0,0],[v.length,z.degrees]])])],
      description:`At ${fmt(v.torque*t)} N·m, peak shear is ${fmt(stress,3)} MPa and angular lag is ${fmt(z.degrees,4)}°. The ${fmt(v.outer)} mm shaft weighs ${fmt(z.mass,4)} kg.`,
      feedback:!v.torque||!t?'With no torque the coupling has no angular lag. Advance the load to compare the two limits.':stress>65?'The section is over the shear criterion. Shortening it cannot lower this stress. Increase polar moment or reduce torque.':z.degrees>2?'The shear check passes. The coupling still lags too far. Compare a larger diameter with a shorter unsupported drive length.':'Both elastic criteria pass at this torque. Check the mass before removing more material.',
      warning:stress>65?'Elastic trial above the 65 MPa exercise limit. No failure or permanent deformation is predicted here.':undefined
    }
  },
  challenge:{
    title:'Deliver the angle',
    brief:'Transmit 100 N·m over 0.80 m with G = 80 GPa. Stay at or below 65 MPa shear, 2° twist, 26 mm outside diameter and 3.00 kg. Choose the diameter and bore.',
    twist:'The drive now spans 1.10 m at 140 N·m. Outside diameter may reach 32 mm, mass may reach 2.70 kg. Keep G = 80 GPa and the same shear and twist limits.',
    answer:{outer:24,bore:0},
    alternate:{outer:32,bore:80,length:1.1,torque:140},
    review:'A solid 24 mm drive gives 36.84 MPa and 1.759° at 2.823 kg. For the longer drive I keep a 32 mm envelope and bore it to 25.6 mm. That gives 36.86 MPa and 1.815° at 2.484 kg. I would check the wall at the coupling and measure lag under torque before accepting the design.',
    check:(v,twist)=>{
      if(v.modulus!==80||Math.abs(v.length-(twist?1.1:.8))>1e-9||v.torque!==(twist?140:100))
        return {pass:false,reason:twist?'Set 140 N·m over 1.10 m and restore G to 80 GPa.':'Use 100 N·m, 0.80 m and G = 80 GPa.'}
      if(!twist&&v.outer>26)return {pass:false,reason:'The original housing limits the outside diameter to 26 mm.'}
      const q=driveShaft(v)
      if(q.stress>65e6)return {pass:false,reason:'The outside fiber exceeds 65 MPa. Increase the material’s moment arm.'}
      if(q.degrees>2)return {pass:false,reason:`Shear passes but lag reaches ${fmt(q.degrees,4)}°. Increase polar moment without changing the required length.`}
      if(q.mass>(twist?2.7:3))return {pass:false,reason:'The shaft is too heavy. A larger bore removes material close to the axis first.'}
      return {pass:true,reason:`The design gives ${fmt(q.stress/1e6,3)} MPa, ${fmt(q.degrees,4)}° and ${fmt(q.mass,4)} kg. Each is within its exercise limit.`}
    }
  }
})
export default [coupon,recovery,pair,twist]
