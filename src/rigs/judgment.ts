import { choiceIndex, finite, fitLimits, nonnegative, positive, range, transitionGap } from './physics'
import { control, count, eq, eventGrid, fmt, lerp, rig, metric, plot, level, pointSeries, preset, select, series, source } from './factory'
import { drawFit, drawStack } from './judgment-inspection'
import { drawBudget, drawTrial } from './judgment-production'
import type { Point,Values } from './types'

export { fitLimits } from './physics'

const expansion=source('OpenStax University Physics II, thermal expansion','https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion')
const stackRef=source('University of Washington, arithmetic tolerance stacks','https://faculty.washington.edu/fscholz/DATAFILES/Rtolerancing/TOLSTACK.pdf#page=7')
const metrology=source('NIST/SEMATECH, treatment of measurement bias','https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc58.htm')
const printing=source('Prusa Research, modeling with 3D printing in mind','https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135')
const verification=source('NASA, Standard for Models and Simulations','https://standards.nasa.gov/standard/NASA/NASA-STD-7009')

const mm=1e-3,ppm=1e-6
const frameAlpha=23*ppm
const cad=control('cad','CAD outside width','mm',39.5,40.4,.01)
const process=control('tolerance','Printed width bound, ±','mm',.03,.15,.01)
const gapConvention='Clearance is the full opening minus the outside width, before any contact deformation. Negative clearance means geometric interference. All widths are specified at 20 °C.'
const nominalSlot=40*mm,slotTol=.02*mm
const toMM=(m:number)=>m/mm

function fitState(v:Values,t:number){
  const T=lerp(20,v.temperature,t)
  const at=(u:number)=>fitLimits(v.slot*mm,v.slotTol*mm,v.width*mm,v.tolerance*mm,u)
  const z=at(T),limits=[at(20),at(v.temperature)]
  const extent=Math.max(...limits.flatMap(q=>[Math.abs(q.min),Math.abs(q.max)]))
  return {...z,T,s:z.opening*v.slotTol/v.slot,d:z.width*v.tolerance/v.width,extent}
}

const fit=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawFit(p,fitState(v,t),baseline&&fitState(baseline,t)),
  id:'12-01',title:'A slide that binds after warm-up',
  question:'The printed carriage is narrower than the slot on the drawing. Does every allowed carriage fit?',
  instruction:'Reduce printed width from 39.95 to 39.85 mm. Compare the tightest and loosest gaps. How much play comes with the extra clearance?',
  controls:[control('width','Printed outside width','mm',39.5,40.1,.01),process,control('slot','Slot width','mm',39.9,40.1,.01),control('slotTol','Slot bound, ±','mm',0,.08,.005),control('temperature','Service temperature','°C',0,80,1)],
  defaults:{width:39.95,tolerance:.08,slot:40,slotTol:.02,temperature:20},
  presets:[preset('Hot carriage',{temperature:60}),preset('More room',{width:39.7,temperature:60}),preset('Interference at every limit',{width:40.1,slot:39.9})],
  assumptions:'A printed tongue slides between straight parallel machined faces. Sizes vary independently within their limits. Both parts expand or contract freely and uniformly from 20 °C to the service setting. Use illustrative linear expansion rates of 80 µm/(m·K) for the tongue and 23 for the slot.',
  sign:gapConvention,
  limit:'Form, alignment, moisture, surface texture and thermal gradients can consume the calculated gap. Interference alone does not determine assembly force.',
  sources:[expansion,stackRef],
  formula:eq`g_{\min}=(S-t_S)(1+\alpha_S\Delta T)-(D+t_D)(1+\alpha_D\Delta T)`,
  symbols:'S and D are nominal slot and tongue widths. The positive bounds t are half-widths of the allowed intervals. Use consistent lengths, expansion coefficients α in 1/K and temperature change in K.',
  derive:'Select the smallest allowed opening and largest allowed tongue. Expand each limiting size by its own fractional change, then subtract. For the loosest pair, reverse both size limits.',
  counterexample:'When both parts have the same expansion coefficient, a positive original gap grows in the same proportion as the sizes. A faster-expanding tongue can instead consume the gap.',
  solve:(v,t)=>{
    const at=(T:number)=>fitLimits(v.slot*mm,v.slotTol*mm,v.width*mm,v.tolerance*mm,T)
    const T=lerp(20,v.temperature,t),z=at(T)
    return {
      metrics:[metric('min','Tightest gap','mm',toMM(z.min),5),metric('nominal','Nominal gap','mm',toMM(z.nominal),5),metric('max','Loosest gap','mm',toMM(z.max),5),metric('slot','Nominal opening','mm',toMM(z.opening),5),metric('width','Nominal tongue','mm',toMM(z.width),5),metric('temperature','Current temperature','°C',T,3)],
      plots:[plot('All allowed pairs','Temperature','°C','Clearance','mm',[series('Tight',0,80,u=>toMM(at(u).min)),series('Nominal',0,80,u=>toMM(at(u).nominal)),series('Loose',0,80,u=>toMM(at(u).max)),level('Touching',0)],T)],
      description:`At ${fmt(T,3)} °C, the nominal clearance is ${fmt(toMM(z.nominal),5)} mm. Allowed pairs span ${fmt(toMM(z.min),5)} through ${fmt(toMM(z.max),5)} mm.`,
      feedback:z.min>1e-12?'Even the largest tongue clears the smallest slot in this size model. Check whether the loose pair has excessive play.':z.max< -1e-12?'Every allowed pair interferes before deformation. Increase opening width or remove material from the tongue.':Math.abs(z.min)<1e-12?'The tightest pair just touches. There is no remaining room for roughness or alignment error.':'The limits admit a binding pair. A positive nominal gap alone cannot clear the tolerance range.',
      warning:z.min< -1e-12?'The tight pair has geometric interference. No contact stress is calculated.':undefined
    }
  }
})

/** Frame datum distance minus two inward strips and a printed tongue.
 * A bounded single-assembly measurement is a separate source of evidence.
 */
export function toleranceStack(v:Values,t=1){
  const nominal=(52-2*6-positive(v.width))*mm
  const tolerance=(nonnegative(v.frame)+2*nonnegative(v.strip)+nonnegative(v.tolerance))*mm
  const indicated=finite(v.reading)*mm,bias=finite(v.bias)*mm,bound=nonnegative(v.uncertainty)*mm
  const corrected=indicated-bias
  const lower=corrected-bound,upper=corrected+bound
  const min=nominal-tolerance,max=nominal+tolerance
  const classify=(lo:number,hi:number)=>lo>=.10*mm-1e-12&&hi<=.45*mm+1e-12?'within':hi<.10*mm-1e-12||lo>.45*mm+1e-12?'outside':'overlap'
  const consistent=upper>=min-1e-12&&lower<=max+1e-12
  return {nominal,min,max,corrected,lower,upper,part:classify(lower,upper),lot:classify(min,max),consistent,
    sample:lerp(min,max,range(t))}
}
const stack=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawStack(p,v,toleranceStack(v,t),t,baseline&&toleranceStack(baseline,t),baseline),
  id:'12-02',title:'The one slide on the bench',
  question:'A gauge reads 0.12 mm against a 0.10 mm minimum. Is this slide ready for acceptance?',
  instruction:'Change the indicated gap from 0.12 to 0.14 mm. Compare the corrected reading and its lower bound with the 0.10 mm minimum.',
  controls:[control('reading','Indicated gap','mm',-.1,.6,.005),control('bias','Known gauge bias','mm',-.05,.05,.005),control('uncertainty','Residual error bound, ±','mm',0,.06,.005),control('frame','Frame bound, ±','mm',.01,.1,.01),control('strip','Each strip bound, ±','mm',.005,.06,.005),control('width','Printed width','mm',39.5,39.95,.01),process],
  defaults:{width:39.74,tolerance:.08,frame:.04,strip:.02,reading:.12,bias:.01,uncertainty:.02},
  presets:[preset('Finer gauge',{uncertainty:.005}),preset('Wide production spread',{frame:.08,strip:.05}),preset('Check the setup',{reading:.54})],
  assumptions:'At 20 °C, two 6.00 mm guide strips project inward from frame datums 52.00 mm apart. The gap must lie between 0.10 and 0.45 mm inclusive. Dimensional bounds can all occur together. The simulated gauge has a known signed bias and a hard residual error bound. Replay sweeps the allowable stack from tight to loose.',
  sign:'Positive bias means the gauge reads high. Subtract it from the indicated gap. The residual bound is a length on either side of the corrected estimate.',
  limit:'A hard bound is a teaching assumption. A statistical uncertainty statement needs a coverage model. Inspecting one slide does not establish a whole process distribution.',
  sources:[stackRef,metrology],
  formula:eq`g=F-s_1-s_2-D,\quad t_g=t_F+2t_s+t_D,\quad \hat g=y-b`,
  symbols:'All lengths in the same unit. F is datum spacing, s each strip thickness and D the printed width. Positive t values are one-sided bounds. The gauge reads y with bias b.',
  derive:'For the smallest clearance, shrink the frame and enlarge both strips and the tongue. Every tolerance subtracts from clearance in that combination. Correct the gauge separately. Accept the inspected gap only when its full bounded interval lies inside the limits and the evidence is consistent.',
  counterexample:'A batch can permit a too-tight assembly even if a particular inspected slide is in tolerance. Conversely, an impossible reading can expose a datum or calibration problem.',
  solve:(v,t)=>{
    const z=toleranceStack(v,t),lo=toMM(z.lower),hi=toMM(z.upper),min=toMM(z.min),max=toMM(z.max)
    const span=(n:number,label:string,a:number,b:number)=>pointSeries(label,[[a,n],[b,n]],['Lower bound','Upper bound'])
    return {
      metrics:[metric('corrected','Corrected gap','mm',toMM(z.corrected),4),metric('lower','Gauge lower bound','mm',lo,4),metric('upper','Gauge upper bound','mm',hi,4),metric('min','Stack minimum','mm',min,4),metric('max','Stack maximum','mm',max,4),metric('sample','Swept clearance','mm',toMM(z.sample),4)],
      plots:[plot('Acceptance and evidence','Clearance','mm','Interval row','',[span(3,'3 · Allowed',.1,.45),span(2,'2 · Production',min,max),span(1,'1 · Inspected',lo,hi)],toMM(z.sample),{by:'step',note:'Sample 1 compares lower bounds. Sample 2 compares upper bounds. Each interval spans its own range of clearances.'})],
      description:`Permitted combinations give ${fmt(min,4)} to ${fmt(max,4)} mm. After the bias correction, the inspected gap lies between ${fmt(lo,4)} and ${fmt(hi,4)} mm. ${z.lot==='within'?'All drawing combinations meet the gap requirement.':'The drawing allows an out-of-limit combination.'}`,
      feedback:!z.consistent?'The gauge and stack intervals do not overlap. Check the datum, calibration and individual sizes before accepting this slide.':z.part==='within'?'The inspected interval fits inside both limits. Check the full stack separately before clearing the drawing.':z.part==='outside'?'The full gauge interval is beyond an acceptance limit. Set this slide aside and check its component widths.':'The inspected interval crosses an acceptance line. Reduce measurement uncertainty before making a pass or fail decision.',
      warning:!z.consistent?'The indicated assembly conflicts with the assumed part limits.':undefined
    }
  }
})

/** Constant-width extrusion paths in a centered wall. This classroom
 * constraint is a minimum geometric path budget, not a slicing algorithm.
 */
export function printBudget(v:Values,t=1){
  if(!Number.isInteger(v.paths)||v.paths<1)throw new RangeError('Use a whole number of perimeter paths.')
  const width=positive(v.cad)*mm*(1-range(v.shrink/100)*range(t))
  const tol=nonnegative(v.tolerance)*mm
  const wall=(width-tol-positive(v.pocket)*mm)/2,required=v.paths*positive(v.bead)*mm
  const gap=fitLimits(nominalSlot,slotTol,width,tol,20)
  return {width,wall,required,margin:wall-required,gap}
}

// Use the existing 1e−9 mm arithmetic allowance consistently. At an exact
// fit, subtracting two widths can leave a spurious negative table entry.
const printRoundoff=1e-9
const printMargin=(mm:number)=>Math.abs(mm)<=printRoundoff?0:mm

/** Intersect the two clearance limits with the path budget in finished
 * millimeters. Then undo shrinkage to distinguish a missing slider tick
 * from a set of dimensions that cannot coexist even with continuous input. */
function printFeedback(v:Values,t:number,need:number,margin:number,badGap:boolean){
  const tol=v.tolerance,room=toMM(nominalSlot),slot=toMM(slotTol)
  const lower=room+slot-.42+tol,upper=room-slot-.10-tol
  const bestWall=(upper-tol-v.pocket)/2
  const eps=printRoundoff
  if(lower>upper+eps)
    return `The two size bounds give a clearance spread of ${fmt(2*(slot+tol),10)} mm. The 0.10–0.42 mm band spans only 0.32 mm. No CAD width can fit it. Reduce the print bound to ±0.14 mm or less, then recheck the walls.`
  if(need>bestWall+eps)
    return `At the 0.10 mm clearance limit, the widest permissible body guarantees only ${fmt(bestWall,10)} mm per wall. The paths need ${fmt(need,10)} mm. Changing CAD width alone cannot meet both limits. Try a smaller pocket or pitch.`
  const factor=1-v.shrink*t/100
  const low=Math.max(cad.min,Math.max(lower,v.pocket+2*need+tol)/factor)
  const high=Math.min(cad.max,upper/factor)
  const first=Math.ceil((low-cad.min-eps)/cad.step)
  const last=Math.floor((high-cad.min+eps)/cad.step)
  const status=margin< -eps?`The path budget is short by ${fmt(-margin,10)} mm per side.`:
    badGap?'The paths fit, but the clearance leaves the 0.10–0.42 mm band.':
    'The path budget and width limits both pass.'
  if(first>last){
    const example=fmt((low+high)/2,10)
    const slack=high-low<=eps?`Only a ${fmt(upper,10)} mm mean printed width works, with no spare margin.`:'The available interval lies between slider ticks.'
    const action=margin>=-eps&&!badGap?'Check whether the process can really hold these bounds.':
      `To test the model, type ${example} mm for CAD outside width at this shrinkage, or tighten the print bound.`
    return `${status} ${slack} No 0.01 mm slider setting works. ${action}`
  }
  const left=fmt(cad.min+first*cad.step),right=fmt(cad.min+last*cad.step)
  if(high-low<=eps)return status+` Only the ${left} mm slider setting meets both limits. It leaves no spare margin.`
  if(margin>=-eps&&!badGap)return status+' Check the actual path spacing at a corner before approving the toolpath.'
  return status+(first===last?` Only the ${left} mm slider setting meets both limits at this shrinkage.`:
    ` At this shrinkage, the slider settings from ${left} to ${right} mm meet both limits.`)
}

const fabrication=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawBudget(p,v,printBudget(v,t),t,baseline&&printBudget(baseline,t)),
  id:'12-03',title:'Room for four perimeter paths',
  question:'The outside width fits the frame. Can the printer still leave four paths beside the electronics pocket?',
  instruction:'Reduce the finished path pitch from 0.45 to 0.40 mm. Compare minimum wall, required wall and the new margin.',
  controls:[control('bead','Finished path pitch','mm',.35,.6,.01),count('paths','Required full paths','paths',2,6),control('pocket','Maximum centered pocket','mm',35,37,.05),cad,control('shrink','Width shrinkage','%',0,1,.05),process],
  defaults:{cad:39.9,bead:.45,paths:4,pocket:36.2,shrink:.5,tolerance:.08},
  presets:[preset('Narrower paths',{bead:.4}),preset('Extra perimeter',{paths:5}),preset('Wider CAD body',{cad:40.2})],
  assumptions:'Assume the mean printed width equals the CAD width reduced by the selected shrink fraction. A hard width bound limits departures from that mean. A centered finished pocket has the specified maximum size. Each wall needs the chosen number of full path pitches. The 40.00 ± 0.02 mm opening needs 0.10 to 0.42 mm total clearance. Replay sweeps assumed shrinkage from zero.',
  sign:'Wall margin is available wall minus required full-path width. Positive clearance leaves room around the printed body. The pocket and path pitch are finished dimensions.',
  limit:'Actual path spacing depends on overlap, extrusion width and slicer settings. Warping, tool access, pocket position errors and strength across layers need their own checks. Inspect the toolpath and print a coupon.',
  sources:[printing,stackRef],
  formula:eq`D=D_{\rm CAD}(1-s),\quad w_{\min}=\frac{D-t_D-P_{\max}}{2},\quad w_{\min}\ge Np`,
  symbols:'D is mean finished width, s shrink fraction, tᴅ width bound, P maximum pocket width, N whole paths and p their effective pitch. Use one length unit throughout.',
  derive:'Start with the smallest printed body and the largest centered pocket. Divide the leftover width between two walls. Compare one wall with the full paths. The widest slot and narrowest body set the loose gap. The opposite pair sets the tight gap. Changing CAD width shifts both gaps together. Their spread is twice the sum of the two size bounds.',
  counterexample:'A wider body can clear the path budget at the expense of a binding fit. A smaller path pitch may fix both constraints while increasing print time.',
  solve:(v,t)=>{
    const z=printBudget(v,t),min=toMM(z.gap.min),max=toMM(z.gap.max)
    const wall=toMM(z.wall),need=toMM(z.required),margin=toMM(z.margin)
    const badGap=printMargin(min-.1)<0||printMargin(.42-max)<0
    const sample=(cad:number)=>printBudget({...v,cad},t)
    const grid=eventGrid(cad.min,cad.max,Math.round((cad.max-cad.min)/cad.step),v.cad,'Current CAD width')
    return {
      metrics:[metric('width','Mean printed width','mm',toMM(z.width),5),metric('wall','Minimum wall','mm',wall,5),metric('required','Required wall','mm',need,4),metric('margin','Wall margin','mm',margin,5),metric('min','Minimum clearance','mm',min,5),metric('max','Maximum clearance','mm',max,5)],
      plots:[{...plot('Changing the outside width','CAD width','mm','Margin','mm',[
        grid.trace('Wall paths',x=>printMargin(toMM(sample(x).margin))),
        grid.trace('Tight clearance',x=>printMargin(toMM(sample(x).gap.min)-.1)),
        grid.trace('Loose clearance',x=>printMargin(.42-toMM(sample(x).gap.max))),
        level('Limit',0)
      ],v.cad,Number(fmt(v.cad,6))===v.cad?undefined:{
        by:'step',note:`The marked row uses the full CAD width of ${v.cad} mm. The table rounds the width to six decimal places.`
      }),landmark:grid.landmark}],
      description:`At ${fmt(v.shrink*t,4)}% shrinkage, each worst-case centered wall has ${fmt(wall,5)} mm for ${v.paths} paths needing ${fmt(need,4)} mm. Clearance spans ${fmt(min,5)} to ${fmt(max,5)} mm.`,
      feedback:printFeedback(v,t,need,margin,badGap)
    }
  }
})

/** Fixed simulated comparison data. Changes are relative to the same
 * reference fixture at 20 °C. These are separate from the design dimensions.
 */
const observations:Point[]=[[30,-.023],[40,-.046],[50,-.069],[60,-.091]]
const ref=39.74*mm,obsLimit=.005*mm
export function trialEvidence(v:Values) {
  choiceIndex(v.model,1)
  const alpha=v.model?positive(v.alpha)*ppm:frameAlpha
  const pred=(T:number)=>(nominalSlot*frameAlpha-ref*alpha)*(T-20)
  const rows=observations.map(([T,change])=>{
    const reading=change*mm,predicted=pred(T)
    // At a known positive temperature rise, larger tongue expansion
    // decreases the gap. Inverting the endpoints reverses their order.
    const coefficient=(gapChange:number)=>(nominalSlot*frameAlpha-gapChange/positive(T-20))/ref
    return {T,reading,predicted,residual:predicted-reading,
      lower:coefficient(reading+obsLimit),upper:coefficient(reading-obsLimit)}
  })
  const lower=Math.max(...rows.map(r=>r.lower)),upper=Math.min(...rows.map(r=>r.upper))
  if(lower>upper)throw new RangeError('The fixture admits no common linear expansion coefficient.')
  const maxError=Math.max(...rows.map(z=>Math.abs(z.residual)))
  return {alpha,pred,rows,maxError,lower,upper,consistent:maxError<=obsLimit+1e-12}
}
/** Service intervals use the full stated coefficient range, separate from
 * the simulated fixture check. Endpoints suffice for linear expansion.
 */
export function carriageTrial(v:Values,t=1) {
  const d=positive(v.cad)*mm*.995,tol=nonnegative(v.tolerance)*mm
  const evidence=trialEvidence(v),u=v.model?3*ppm:0
  const envelope=(T:number,lower:number,upper:number)=>{
    range(T,20,80)
    const lo=fitLimits(nominalSlot,slotTol,d,tol,T,upper)
    const hi=fitLimits(nominalSlot,slotTol,d,tol,T,lower)
    return {T,min:lo.min,max:hi.max}
  }
  const at=(T:number)=>envelope(T,evidence.alpha-u,evidence.alpha+u)
  range(v.hot,20,80)
  const cold=at(20),hot=at(v.hot),current=at(lerp(20,v.hot,range(t)))
  const min=Math.min(cold.min,hot.min),max=Math.max(cold.max,hot.max)
  const wall=(d-tol-.0362)/2
  // A separate sensitivity question lets any fixture-compatible value be
  // the nominal coefficient, with the same ±3 µm/(m·K) production spread.
  const trialHot=envelope(v.hot,evidence.lower-3*ppm,evidence.upper+3*ppm)
  const wide={min:Math.min(cold.min,trialHot.min),max:Math.max(cold.max,trialHot.max)}
  return {evidence,min,max,cold,hot,current,at,wall,wide}
}
const validation=rig({
  assembly:true,
  paint:(p,v,t,{baseline})=>drawTrial(p,v,carriageTrial(v,t),baseline&&carriageTrial(baseline,t)),
  id:'12-04',title:'A simulator that predicts more room',
  question:'The model says the gap grows with heat. The comparison fixture loses clearance. Which input would you audit first?',
  instruction:'Switch from the frame coefficient for both parts to separate coefficients. Read the largest fixture residual and the smallest service gap. Do they tell the same story?',
  controls:[select('model','Expansion model','Frame coefficient for both','Separate coefficients'),control('alpha','Printed expansion rate','µm/(m·K)',65,100,1),cad,process,control('hot','Upper service temperature','°C',40,80,1)],
  defaults:{model:0,alpha:80,cad:39.95,tolerance:.08,hot:60},
  presets:[preset('Two materials',{model:1}),preset('Extrapolation',{model:1,hot:75,tolerance:.05}),preset('Clearance tradeoff',{model:1,cad:39.8})],
  assumptions:'The simulated comparison fixture has a 40.00 mm slot and 39.74 mm tongue at 20 °C. Its four gap changes have a supplied error bound of ±0.005 mm. In the separate design, use a 40.00 ± 0.02 mm slot and 0.50% print shrinkage. The frame’s linear expansion coefficient is 23 µm/(m·K). The separate-coefficient model allows ±3 µm/(m·K) variation around the selected expansion coefficient for the printed material in production. Materials expand uniformly from 20 °C.',
  sign:'A positive residual means the model predicts more clearance change than the simulated observation. Production gaps are full widths, with limits of 0.10 and 0.42 mm. A 36.20 mm centered pocket needs four 0.40 mm path pitches per side at 20 °C. Uncertainty limits are deterministic bounds, without a probability claim.',
  limit:'A simulated fixture can rule out an inconsistent model. Tuning against those same points weakens their independence. Above 60 °C the model extrapolates. A real trial should test held-out parts and temperatures.',
  sources:[expansion,verification,metrology,printing],
  formula:eq`\Delta g=(S_0\alpha_S-D_0\alpha_D)\Delta T,\qquad e_i=\Delta g_{\rm model}-\Delta g_{i,\rm obs}`,
  symbols:'Reference opening S₀ and width D₀ use the same length unit. Linear expansion rates α in 1/K, temperature change ΔT in K. Compare the magnitude of every residual e with the supplied bound.',
  derive:'Subtract the expanded fixture sizes and compare the gap change with each observation. Inverting the equation at both error limits gives a range of tongue coefficients for each reading. Their overlap contains every coefficient consistent with all four readings. The brief uses your chosen value with ±3 µm/(m·K) production variation. The ungraded check allows the whole overlap plus the same variation.',
  counterexample:'Both models reproduce the starting gap exactly. A single room-temperature check cannot distinguish a matched expansion model from a differential one.',
  solve:(v,t)=>{
    const z=carriageTrial(v,t),q=z.evidence,min=toMM(z.min),max=toMM(z.max)
    // An admissible setting quoted to three places must round inward.
    // The production sensitivity check still uses the unrounded interval.
    const lower=Math.ceil(1000*q.lower/ppm)/1000,upper=Math.floor(1000*q.upper/ppm)/1000
    const discrepancy=toMM(q.maxError),places=!q.consistent&&fmt(discrepancy,6)===fmt(toMM(obsLimit),6)?9:6
    const worst=q.rows.find(r=>Math.abs(r.residual)===q.maxError)!
    const gauge=(offset:number)=>q.rows.map((r):Point=>[r.T,toMM(r.reading)+offset])
    return {
      metrics:[metric('error','Largest fixture residual','mm',discrepancy,places),metric('min','Minimum service gap','mm',min,6),metric('max','Maximum service gap','mm',max,6),metric('now','Tight gap now','mm',toMM(z.current.min),6),metric('wall','Smallest wall at 20 °C','mm',toMM(z.wall),5),metric('temperature','Current temperature','°C',z.current.T,3)],
      plots:[plot('Simulated fixture at four temperatures','Temperature','°C','Gap change','mm',[pointSeries('Model',q.rows.map(r=>[r.T,toMM(r.predicted)])),pointSeries('Simulated',gauge(0)),pointSeries('Upper bound',gauge(.005)),pointSeries('Lower bound',gauge(-.005))]),
        plot('Different production carriage','Temperature','°C','Clearance','mm',[series('Tight',20,v.hot,T=>toMM(z.at(T).min)),series('Loose',20,v.hot,T=>toMM(z.at(T).max)),level('Minimum',.1),level('Maximum',.42)],z.current.T)],
      description:`The largest simulated fixture discrepancy is ${fmt(discrepancy,places)} mm at ${worst.T} °C against a 0.005 mm bound. The proposed production gap spans ${fmt(min,6)} to ${fmt(max,6)} mm from 20 to ${fmt(v.hot)} °C.`,
      feedback:!v.model?'Both parts currently use the frame coefficient. Select separate coefficients to test the printed rate. Changing CAD width cannot repair the fixture prediction.':
        !q.consistent?`At ${worst.T} °C the model predicts too ${worst.residual>0?'little':'much'} gap closure. Check the printed expansion rate against the fixed fixture.`:
        min<.1-1e-9?'The reference agrees, but the tight production pair lacks running clearance. Reduce the printed width or tighten its size bound.':
        max>.42+1e-9?'The loose pair permits too much play. A narrower print tolerance can help without consuming the entire hot clearance.':
        `The selected coefficient clears the gap limits. For rates entered to three decimal places, the fixture admits ${fmt(lower,3)} through ${fmt(upper,3)} µm/(m·K). The ungraded check uses the full unrounded interval plus production variation. Its minimum gap is ${fmt(toMM(z.wide.min),6)} mm. ${z.wide.min<.0001-1e-12?'That wider range can consume the running clearance.':'Check the remaining margin against the next source of error.'}`,
      warning:transitionGap(v.hot,60,v.hot+273.15)>0?'The fixture data stop at 60 °C. The hotter design prediction is an extrapolation.':!q.consistent?'These service predictions use a model that disagrees with the supplied fixture.':undefined
    }
  },
  challenge:{
    title:'Release the carriage drawing',
    brief:'Choose a coefficient consistent with every simulated fixture change within 0.005 mm. Allow ±3 µm/(m·K) about that value in production. At a fixed ±0.08 mm print bound, keep the full production clearance within 0.10–0.42 mm from 20 to 60 °C. Leave four 0.40 mm path pitches on each side of a 36.20 mm centered pocket at 20 °C.',
    twist:'The owner asks for a 75 °C estimate. Set the improved print bound to ±0.05 mm. Keep all other limits. Treat this as an extrapolation and name a test you would require before release.',
    answer:{model:1,alpha:80,cad:39.90},
    alternate:{model:1,alpha:80,cad:39.89,hot:75,tolerance:.05},
    review:'I use separate rates of 23 and 80 µm/(m·K). The largest discrepancy is 0.001224 mm. A CAD width of 39.90 mm gives 0.10421 to 0.39950 mm clearance. At 75 °C I use 39.89 mm and the tighter process for 0.10861 to 0.37945 mm. I would hot-soak an independent tight pair at 75 °C and measure both gap and sliding force.',
    tradeoff:'A narrower 39.89 mm part shifts the original gap range to 0.11419–0.40945 mm. With the improved process, 39.88 mm gives 0.11860–0.38940 mm. Both choices buy hot clearance at the cost of a looser cold fit and thinner walls. If I retain all coefficients consistent with the fixture, the first 39.90 mm design can fall to 0.09857 mm. Using 39.89 mm raises that minimum to 0.10856 mm.',
    check:(v,twist)=>{
      if(transitionGap(v.hot,twist?75:60,v.hot+273.15)!==0||Math.abs(v.tolerance-(twist?.05:.08))>1e-9)
        return {pass:false,reason:twist?'Set the hot limit to 75 °C and print bound to ±0.05 mm.':'Keep the hot limit at 60 °C and the print bound at ±0.08 mm.'}
      const z=carriageTrial(v)
      if(!z.evidence.consistent)return {pass:false,reason:'The fixed comparison fixture disagrees with the model. Check its expansion rates before changing the new part.'}
      if(z.wall<.0016-1e-12)return {pass:false,reason:'The tight outside width leaves less than 1.60 mm per wall beside the centered pocket.'}
      if(z.min<.0001-1e-12)return {pass:false,reason:'The smallest service gap is below 0.10 mm. Check the largest tongue at the high expansion rate.'}
      if(z.max>.00042+1e-12)return {pass:false,reason:'The loosest pair exceeds 0.42 mm. Increase outside width slightly and revisit the hot end.'}
      return {pass:true,reason:`The modeled service gap is ${fmt(toMM(z.min),6)} to ${fmt(toMM(z.max),6)} mm. ${twist?'The 75 °C estimate still needs a new physical check.':'The fixture comparison and wall budget both pass.'}`}
    }
  }
})
export default [fit,stack,fabrication,validation]
