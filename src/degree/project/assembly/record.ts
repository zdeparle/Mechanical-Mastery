import {parseProjectQuantity} from '../../../bank/units'
import type {Vault} from '../../../core/vault'
import {assemblyPath} from '../brief'
import {shafts,drives,bearings,defaultSelection,solve,observe,type Selection,type Condition,type AssemblyResult,type Observation} from './model'
import {currentArticle,type Forecast,type First,type Design,type Defense,type Assessment,type Verdict} from './validation'

type Reading=Pick<Vault,'get'>
export const path=assemblyPath
export const edition='AX · 1'
export const options=shafts.flatMap(shaft=>drives.flatMap(drive=>bearings.map(bearing=>solve({shaft,drive,bearing}))))
export const url=(id:string,stage:Condition='scan',anchor='')=>path+'?part='+id+'&pass='+stage+(anchor?'#'+anchor:'')
export const description=(s:Selection)=>s.shaft+' mm · '+s.drive+' teeth · '+s.bearing+' bearings'
export const initialForecast:Forecast={reason:'',force:'',estimate:'',help:false}
export const initialDesign:Design={alternative:'',basis:'',experiment:''}
export const initialAssessment:Assessment={point:'',model:'',plan:'',reason:''}
export const initialDefense:Defense={objection:'',action:'',limits:''}
export function recordKeys(id:string){
  const p=':14:design-ax1-'+id+'-'
  const k='coursework:capstone1'+p,t='coursework:capstone2'+p
  return {scan:{rough:k+'rough',method:k+'method',first:k+'first'},drag:{rough:t+'rough',method:t+'method',first:t+'first'},
    design:k+'design',carry:k+'carry',judge:t+'judge',verdict:t+'verdict',defense:t+'defense'}
}
export const selected=(db:Reading,id?:string|null)=>{
  const find=(code:string|undefined|null)=>options.find(s=>s.id===code)
  return find(id)??find(db.get<string>(currentArticle))??solve(defaultSelection)
}
export function articles(db:Reading){
  return options.map(base=>{
    const keys=recordKeys(base.id)
    const first=db.get<First>(keys.scan.first)
    const second=db.get<First>(keys.drag.first)
    const carry=db.get<Design>(keys.carry)
    const verdict=db.get<Verdict>(keys.verdict)
    const defense=db.get<Defense>(keys.defense)
    const complete=verdict&&defense&&Object.values(defense).every(s=>s.trim())
    const started=first||second||carry||verdict||defense||db.get(keys.scan.method)||db.get(keys.drag.method)||db.get(keys.design)||db.get(keys.scan.rough)||db.get(keys.drag.rough)||db.get(keys.judge)
    const stage:Condition=carry?'drag':'scan'
    const status=complete?'Defense written':verdict?'Observation checked':second?'Awaiting judgment':carry?'Ready for the trial':first?'Calculated':started?'Draft':''
    return {base,status,stage,first,second,carry,verdict,defense,link:url(base.id,stage)}
  }).filter(s=>s.status)
}
export const number=(v:number,n=2)=>v.toFixed(n).replace(/^-/,'−')
export const signed=(v:number,n=2)=>(v>0?'+':'')+number(v,n)
export const hours=(v:number)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(v)+' h'
export const passLabel=(r:AssemblyResult)=>r.passes?'All six checks met':r.failed.length===1?'One check unmet':r.failed.length+' checks unmet'
export const pointLabels={within:'Within the limit',outside:'Outside the limit',overlap:'Too close to decide'}
export const modelLabels={consistent:'The intervals overlap',gap:'The intervals are separated'}
export const plans={measure:'Repeat the measurement',modify:'Revise the assembly',extend:'Test the rest of the field'}
export const allowable=(r:AssemblyResult,o:Observation)=>r.trial===o.trial&&r.passes&&o.comparison==='within'&&o.consistent
export function disposition(r:AssemblyResult,o:Observation,v:Assessment){
  if(r.trial!==o.trial)return 'Match the hardware and load before using the observation.'
  if(!v.plan)return 'Write the test that could change your decision.'
  if(v.plan==='extend')return allowable(r,o)?
    'A wider test is reasonable. Keep this point separate from marks used to fit the zero. State the limits on temperature, load and repeat passes.':
    'A wider survey could help diagnose the problem. Resolve the open calculation or observation before treating this article as a candidate for acceptance.'
  if(v.plan==='modify')return !r.checks.life?
    'A change to the bearing rating or shaft speed could restore life. Reopen the input torque and position estimates before testing a new article.':
    !o.consistent?'First separate a shifted datum from real motion at O. A change to the bearing pair alone cannot explain the discrepancy.':
    'Record what the revision is meant to improve. It gets its own identifier, predictions and independent test.'
  return o.comparison==='overlap'?
    'Name a way to narrow the 6 µm bound. Repeating with the same reference may reproduce its bias.':
    'Describe what will differ between trials. A second instrument with an independent zero can help distinguish a bad reference from a repeatable motion error.'
}

export function forecastReadings(r:AssemblyResult,f:Forecast){
  const load=r.condition==='scan'
  const force=parseProjectQuantity(f.force,'N')
  const estimate=parseProjectQuantity(f.estimate,load?'h':'µm')
  const fault='error' in force?force.error:undefined
  const issue='error' in estimate?estimate.error:load&&estimate.value<0?'Bearing life cannot be negative. A shortfall belongs in the comparison with 12,000 h.':undefined
  const x='value' in force?force.value:undefined,y='value' in estimate?estimate.value:undefined
  const near=(a:number,b:number,tol:number)=>Math.abs(a-b)<=tol+1e-10
  const forceOK=x!==undefined&&near(x,r.reactionBN,.05)
  const estimateOK=y!==undefined&&!issue&&near(y,load?r.lifeAH:r.marginUm,load?1:.05)
  const forceHint=forceOK?'The sign and size agree with moment balance about A.':
    x!==undefined&&near(x,-r.reactionBN,.05)?'The magnitude fits. Revisit the moment about A. O and B lie on opposite sides of that bearing.':
    x!==undefined&&near(Math.abs(x),r.pullN/2,.05)?'The difference of the two tensions turns the pulley. For the transverse load, add the pulls of both spans.':
    'Start with a sketch of O, A and B. The force at A disappears when you sum moments about A. Check the direction as well as the arm.'
  const estimateHint=estimateOK?(load?'Your result agrees with the basic life at A in hours.':'Your signed margin includes the comparison allowance once.'):
    load?(y!==undefined&&near(y,r.lifeAH/8,1)?'The inner ring turns with the pulley. The motor turns eight times faster.':'Divide rated revolutions by the turns per hour at the pulley. Use the load at A, including return tension.'):
    y!==undefined&&near(y,r.marginUm+6,.05)?'This leaves no allowance for comparing the prediction to a reading. Reserve 6 µm once.':
    y!==undefined&&near(y,r.guardUm,.05)?'You found the guarded magnitude. Subtract that total from the 80 µm allowance.':
    'Check the signs. The three drive motions add to the lag. Subtract that lag, the two other bounds and one comparison reserve from 80 µm.'
  return {fault,issue,forceOK,estimateOK,forceHint,estimateHint,normalizedForce:x,normalizedEstimate:y}
}

// Preserve the student's notation. A naked quantity uses the field unit.
// When a different unit was supplied, show exactly how it was interpreted.
export function entry(raw:string,value:number|undefined,unit:string){
  const text=raw.trim()
  if(!text||value===undefined)return text
  if(!/[^0-9eE.,−+\s-]/u.test(text))return text+' '+unit
  if(text.endsWith(unit)&&!/\p{L}/u.test(text.slice(0,-unit.length).replace(/[eE]/g,'')))return text
  return text+' ('+String(Number(value.toPrecision(10))).replace(/^-/,'−')+' '+unit+')'
}

// Include the written record even for unfinished or skipped forecasts. A
// download before opening the comparison must not disclose the answer.
export function assemblyNotes(db:Reading){
  const saved=articles(db)
  if(!saved.length)return []
  const lines=['','AX DRIVE STUDY · EDITION 1','Separate simulated records. No AX result changes a D1 or B-series claim.']
  for(const {base,first,second,carry,verdict,defense,link} of saved){
    const k=recordKeys(base.id)
    lines.push('',base.id+' · '+description(base.selection)+' · '+base.cost+' points',link)
    function forecast(r:AssemblyResult,f?:First){
      const v=f??db.get<Forecast>(k[r.condition].rough)
      const helped=f?f.help:v?.help||db.get(k[r.condition].method)
      if(!v){
        if(helped)lines.push(r.trial+' · Method opened')
        return
      }
      const input=forecastReadings(r,v)
      lines.push(r.trial+' · '+r.pullN+' N · '+(!f?'Draft':f.skipped?'Skipped':'First response')+(helped?' · Method opened':''),
        v.reason,'B reaction · '+entry(v.force,input.normalizedForce,'N'),(r.condition==='scan'?'Rating life at A':'Margin')+' · '+entry(v.estimate,input.normalizedEstimate,r.condition==='scan'?'h':'µm'))
      if(f)lines.push('Calculated · '+passLabel(r)+' · B '+signed(r.reactionBN,0)+' N · A life '+hours(r.lifeAH)+' · margin '+signed(r.marginUm)+' µm')
    }
    forecast(base,first)
    const d=carry??db.get<Design>(k.design)
    if(d)lines.push(carry?'Carried into trial 02':'Design draft','Alternative · '+d.alternative,d.basis,d.experiment)
    const drag=solve(base.selection,'drag')
    forecast(drag,second)
    const v=verdict??db.get<Assessment>(k.judge)
    if(second){
      const o=observe(base.selection)
      lines.push('Simulated residual · '+signed(o.readingUm,0)+' ± '+o.boundUm+' µm at X = 300.05 mm')
      if(verdict)lines.push('Comparison · '+pointLabels[o.comparison]+' · '+modelLabels[o.consistent?'consistent':'gap'])
    }
    if(v)lines.push(verdict?(verdict.skipped?'Skipped judgment':'First judgment'):'Draft judgment',
      v.point?pointLabels[v.point]:'',v.model?modelLabels[v.model]:'',v.plan?plans[v.plan]:'',v.reason)
    if(defense)lines.push('Objection',defense.objection,'Next test',defense.action,'Limits on the claim',defense.limits)
  }
  return lines
}
