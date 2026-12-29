import {test} from 'node:test'
import assert from 'node:assert/strict'
import {guideFor} from '../../src/course/book'
import {skills} from '../../src/course/catalog'
import {checkStep} from '../../src/course/stepFeedback'

/**
 * A learner can enter directly at the practice step with the worked case
 * collapsed. Read the numerical givens from the prompt itself in reading
 * order. Neither the hint nor a previous exercise supplies a missing input.
 * Signs set by words (west, clockwise, cooling) appear in the relations.
 * Units here are the requested response units. Each chapter test separately
 * checks the model, including precision lost in the printed givens.
 */
type Solution = [unit:string, calculation:(...data:number[])=>number]
const solve: Record<string,Solution> = {
  '01-01':['m',(counts,pitch)=>counts*pitch/1000],
  '01-02':['m',(north,t)=>north*t],
  '01-03':['m/s',(west,t)=>-west/t],
  '01-04':['s',(turn,crossing,fall)=>{
    assert.ok(crossing>turn)
    return crossing-fall
  }],
  '02-01':['m/s',(first,t1,last,t2)=>(last-first)/(t2-t1)],
  '02-02':['m/s',(_shutter,ms,mm)=>mm/ms],
  '02-03':['m',(right,left,start)=>start+right-left],
  '02-04':['m/s',(duration,advance,edge,maxAccel,maxSpeed)=>{
    const dt=duration/4,middle=advance/dt-2*edge
    assert.ok(Math.max(edge,Math.abs(middle-edge))/dt<=maxAccel)
    assert.ok(Math.max(middle,edge)<=maxSpeed)
    return middle
  }],
  '03-01':['N',(a,m)=>m*a],
  '03-02':['m',(mass,v,brake,record)=>{
    const time=Math.min(record,mass*v/brake)
    return time*(v-.5*brake*time/mass)
  }],
  '03-03':['W',(speed,energy,stroke)=>speed*energy/stroke],
  '03-04':['m/s',(mass,initial,impulse)=>initial+impulse/mass],
  '04-01':['N·m',(arm,down,couple)=>couple-arm*down],
  '04-02':['N',(load,reaction)=>load-reaction],
  '04-03':['N',(compression,projection)=>compression*projection],
  '04-04':['N',(restoring,height)=>restoring/height],
  '05-01':['mm²',(force,stress)=>1000*force/stress],
  '05-02':['mm',(length,peak,recovered)=>length*(peak-recovered)/100],
  '05-03':['kN',(k,gap)=>k*gap],
  '05-04':['°',(angle,length,newLength)=>angle*newLength/length],
  '06-01':['N',(load,left)=>left-load],
  '06-02':['mm⁴',(area,inertia,offset)=>inertia+area*offset**2],
  '06-03':['mm',(initialLoad,initialDrop,newLoad)=>initialDrop*newLoad/initialLoad],
  '06-04':['kN',(length,pinned)=>pinned*(length/(2*length))**2],
  '07-01':['mm',(radius,rpm,ramp,t)=>2*Math.PI*radius*t*(rpm+ramp*t/2)/60],
  '07-02':['mm',(mass,inertia)=>Math.sqrt(inertia/mass)],
  '07-03':['mm',(_firstSpeed,ms,speed)=>speed*ms/1000],
  '07-04':['mm',(_delay,force,_frequency,amplitude,limit,newForce)=>{
    const next=amplitude*newForce/force
    assert.ok(amplitude<limit&&next>limit)
    return next
  }],
  '08-01':['N·m',(ratio,torque,percent)=>ratio*torque*(percent/100)**2],
  '08-02':['μm',(stiffness,force)=>1000*force/stiffness],
  '08-03':['kN',(preload,fraction,load)=>Math.max(0,preload-(1-fraction)*load)],
  '08-04':['',(amplitude,mean,endurance,ultimate)=>amplitude/endurance+mean/ultimate],
  '09-01':['mol',(n,v1,t1,v2,t2)=>n*(v2*t1/(v1*t2)-1)],
  '09-02':['J',loss=>0-(-loss)],
  '09-03':['J',(input,rise)=>rise-input],
  '09-04':['J/K',(incoming,hot,rejected,cold)=>rejected/cold-incoming/hot],
  '10-01':['kPa',(depth,rho,extra,cover,g)=>cover+rho*g*(depth+extra)/1000],
  '10-02':['%',(a,b)=>100*a**2/(a**2+b**2)],
  '10-03':['W',(liters,_oldLift,lift,loss,rho,g)=>rho*g*liters*(lift+loss)/60000],
  '10-04':['L/min',(flow,percent,intercept,curvature,nextPercent)=>{
    // Recover the system coefficient from the actual starting point.
    const k=intercept*(percent/100)**2/flow**2-curvature
    assert.ok(k>0)
    return Math.sqrt(intercept*(nextPercent/100)**2/(k+curvature))
  }],
  '11-01':['°C',(power,pad,joint,sink)=>sink+power*(pad+joint)],
  '11-02':['°C',(power,air,area,h)=>air+power/(h*area)],
  '11-03':['W',(_surface,_wall,original,emissivity,newEmissivity)=>original*newEmissivity/emissivity],
  '11-04':['°C',(initial,air,equilibrium,tau,time)=>{
    assert.ok(initial>equilibrium&&equilibrium>air)
    return equilibrium+(initial-equilibrium)*Math.exp(-time/tau)
  }],
  '12-01':['mm',(gap,slot,insert)=>gap+slot-insert],
  '12-02':['mm',(display,high,bound)=>display-high-bound],
  '12-03':['mm',(width,pocket)=>(width-pocket)/(2*4)],
  '12-04':['mm',(prediction,comparison,bound)=>{
    assert.ok(Math.abs(prediction-comparison)>bound)
    return prediction-comparison
  }]
}

function numbers(text:string) {
  const plain=text.replaceAll('−','-').replace(/(?<=\d),(?=\d{3}\b)/g,'')
  return [...plain.matchAll(/[+-]?\d+(?:\.\d+)?/g)].map(m=>Number(m[0]))
}

test('All standalone practice calculations can be solved from their visible givens',async t=>{
  assert.deepEqual(Object.keys(solve),skills.map(s=>s.id))
  let rounded=0
  for(const {id} of skills){
    const guide=await guideFor(id)
    assert.ok(guide,id)
    const f=guide.finish,[unit,calculate]=solve[id]
    assert.equal(f.unit,unit,id)
    const data=numbers(f.prompt)
    assert.equal(data.length,calculate.length,id+' changed givens: '+data)
    const value=calculate(...data)
    assert.ok(Number.isFinite(value)&&Math.abs(value-f.answer)<=f.tolerance,id+' got '+value)
    if(Math.abs(value-f.answer)>1e-9)rounded++
    assert.equal(checkStep(guide,value+' '+unit).status,'correct',id)
    assert.ok(numbers(f.solution).some(v=>Math.abs(v-value)<=f.tolerance),id+' solution must include the answer')
  }
  t.diagnostic(skills.length+' practice steps, including '+rounded+' with rounded printed inputs')
})

test('Every guide keeps a question before its explanation and a distinct follow-up after the worked case',async()=>{
  const prompts=new Set<string>()
  const explanations=new Set<string>()
  for(const {id} of skills){
    const guide=await guideFor(id)
    assert.ok(guide,id)
    const {example,finish}=guide
    assert.equal(guide.id,id)
    for(const d of [guide.prediction,guide.reason,guide.setup]){
      assert.notEqual(d.right,d.other,id)
      assert.notEqual(d.clue,d.why,id)
      assert.ok(!prompts.has(d.prompt),id+' repeated question')
      assert.ok(!explanations.has(d.why),id+' repeated explanation')
      prompts.add(d.prompt);explanations.add(d.why)
      for(const s of [d.prompt,d.right,d.other,d.clue,d.why])assert.ok(s.trim(),id)
    }
    assert.ok(guide.explain.length>=2,id)
    assert.ok(example.steps.length>=2,id)
    assert.notEqual(example.brief,finish.prompt,id)
    assert.notEqual(finish.hint,finish.solution,id)
    for(const s of [guide.objective,guide.encounter,guide.investigate,...guide.explain,
      example.brief,example.model,example.estimate,...example.steps,example.result,example.check,
      finish.prompt,finish.hint,finish.solution,guide.reflect,guide.takeaway,...guide.glossary.flat()]){
      assert.ok(s.trim(),id)
      assert.doesNotMatch(s,/\b(?:undefined|NaN|TBD|TODO|placeholder)\b/,id)
    }
    if(id==='06-03'){
      assert.equal(guide.prediction.prompt,'Where will the camera dip the most?')
      const first=[guide.encounter,guide.prediction.prompt,guide.prediction.clue,guide.prediction.right,guide.prediction.other].join(' ')
      assert.doesNotMatch(first,/on edge|90°|quarter turn|rotate|16 times|sixteenfold/i)
    }
  }
})
