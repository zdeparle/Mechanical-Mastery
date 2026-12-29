import {test} from 'node:test'
import assert from 'node:assert/strict'
import {skills} from '../../src/course/catalog'
import {targets} from '../../src/course/targets'
import {loadRig} from '../../src/rigs'
import {convertQuantity,parseQuantity,unitChoices} from '../../src/bank/units'
import {magnitude,readSetting,readingUnit} from '../../src/core/measurement'

const pi=Math.PI,gravity=9.81,nR=.050*8.31446261815324
const close=(actual:number,expected:number)=>Math.abs(actual-expected)<=1e-7*Math.max(1,Math.abs(expected))

/** Independent balances for the named apparatus at its fixed settings.
 * Numbers here use the corresponding dial and metric units. For turbulent
 * pipe loss, recover Darcy f from a fixed-point form of Colebrook. */
function pipePower(diameterMM:number){
  const D=diameterMM/1000,Q=12/60000,V=4*Q/(pi*D**2),Re=V*D/1e-6
  assert.ok(Re>4000)
  let x=5 // 1 / sqrt(f)
  for(let i=0;i<25;i++)x=-2*Math.log10(15e-6/(3.7*D)+2.51*x/Re)
  return 1000*Q*(2*gravity+(6/(D*x*x)+3)*V**2/2)
}

type Reference=[witness:number[],unit:string,predict:(setting:number)=>number]
const references:Record<string,Reference>={
  '01-01':[[.9],'mm',speed=>1000*3*speed],
  '01-02':[[-60,60],'m/s',angle=>1.2*Math.cos(angle*pi/180)],
  '01-03':[[1.5],'m',turn=>turn-.5*(5-turn)],
  '01-04':[[2.2,3.1],'m',release=>{
    const arrival=release+Math.sqrt(2*1.22625/gravity)
    return Math.min(3,arrival)-.5*Math.max(0,arrival-3)-2.75
  }],

  '02-01':[[-.6],'m/s',middle=>(.8+middle+.4)/4],
  '02-02':[[20,60],'m/s',percent=>{
    const at=percent/25,i=Math.floor(at),v=[0,.8,.8,.4,0]
    return v[i]+(v[i+1]-v[i])*(at-i)
  }],
  '02-03':[[-.8],'m',last=>.8+.8+last],
  '02-04':[[.65],'m',a=>2*Math.min(a,.7)+Math.min(2*a,.7)],

  '03-01':[[40],'N',pull=>12*gravity-.5*pull],
  '03-02':[[60],'m',force=>12*2**2/(2*force)],
  '03-03':[[1.2],'W',stroke=>12*2**3/(2*stroke)],
  '03-04':[[.75],'N',seconds=>2*12*2/seconds],

  '04-01':[[45,135],'N·m',angle=>30*Math.sin(angle*pi/180)],
  '04-02':[[4.5],'N',x=>600*(4-x)/4],
  '04-03':[[1.5],'N',rise=>-Math.hypot(300,600/rise)],
  '04-04':[[3.6],'N',x=>(200*2+600*(4-x))/2],

  '05-01':[[150],'%',length=>100*.12/length],
  '05-02':[[.275],'mm',peak=>100*Math.max(0,peak/100-250/200000)],
  '05-03':[[8.4],'kN',force=>Math.max(0,force-32*.05)/(1+32/22.4)],
  '05-04':[[24],'°',D=>100000*800*32/(80000*pi*D**4)*180/pi],

  '06-01':[[.3,.7],'N·m',cut=>50*Math.min(cut,1-cut)],
  '06-02':[[60],'mm',width=>(200*25+5*width*52.5)/(200+5*width)],
  '06-03':[[.10,.90],'mm',x=>3.125*(4*x*(1-x))**2],
  '06-04':[[16,25],'kN',h=>{
    const weakI=400*Math.min(h,400/h)**2/12
    return pi**2*200000*weakI/2000**2/1000
  }],

  '07-01':[[-960],'mm',rate=>20*pi*(300+rate*.25/2)*.25/60],
  '07-02':[[8,12.5],'m/s²',r=>.06*1000/(20/r+.2*r)],
  '07-03':[[.32],'Hz',mass=>Math.sqrt(80000/mass)/(2*pi)],
  '07-04':[[.06],'mm',damping=>{
    const w=2*pi*95,c=2*damping*Math.sqrt(.20*80000)
    return 2000/Math.hypot(80000-.20*w*w,w*c)
  }],

  '08-01':[[45],'rpm',teeth=>-1200*18/teeth],
  '08-02':[[30],'kN',torque=>torque/(.24*10)],
  '08-03':[[.4],'kN',fraction=>12+fraction*8-8],
  '08-04':[[27],'kN',torque=>Math.max(0,torque/(.24*10)-.75*12)],

  '09-01':[[450],'kPa',T=>nR*T/2.4-100],
  '09-02':[[.80],'J',ratio=>nR*300*Math.log(ratio)],
  '09-03':[[260],'J',T=>nR*(T-300)*Math.log(1.5)],
  '09-04':[[90],'%',recovery=>{
    const net=300*Math.log(2),unrecovered=2.5*300*(1-recovery/100)
    return 100*net/(600*Math.log(2)+unrecovered)
  }],

  '10-01':[[-5],'kPa',cover=>cover+2*gravity],
  '10-02':[[20],'m/s',share=>(share/100)*12/(60000*pi*.004**2)],
  '10-03':[[18],'W',pipePower],
  '10-04':[[50],'L/min',bypass=>{
    // Express total flow directly in multiples of flow through B.
    const ratio=1+Math.sqrt(.27/.12)+bypass/100*Math.sqrt(.27/.18)
    return Math.sqrt(12/(.27+(.015+.035)*ratio**2))
  }],

  '11-01':[[2],'°C',k=>35+20*(.5+.002/(.01*k))],
  '11-02':[[375],'°C',area=>25+20/(20*(.02+.8*area/10000))],
  '11-03':[[100],'W',wall=>.9*.02*5.670374419e-8*(353.15**4-(wall+273.15)**4)],
  '11-04':[[90],'°C',time=>20+60*Math.exp(-time/60)],

  '12-01':[[39.8],'mm',nominal=>39.98-(nominal+.08)],
  '12-02':[[.13],'mm',indicated=>indicated-.01-.02],
  '12-03':[[3],'mm',paths=>(39.9*.995-.08-36.2)/2-paths*.45],
  '12-04':[[40],'mm',cad=>(cad*.995-.08-36.2)/2]
}

test('Each design target is attainable away from the default, using one real control and its stated display units',async t=>{
  assert.deepEqual(Object.keys(targets),skills.map(s=>s.id))
  assert.deepEqual(Object.keys(references),Object.keys(targets))
  const prompts=new Set<string>(),notes=new Set<string>()
  let solutions=0,distinct=0,integer=0
  for(const [id,{input,metric,target,prompt,interpret}] of Object.entries(targets)){
    const r=await loadRig(id)
    const c=r.controls.find(c=>c.key===input)
    assert.ok(c&&!c.options,id+' needs one numeric control')
    const [values,unit,predict]=references[id]
    const read=(x:number)=>{
      const result=r.solve({...r.defaults,[input]:x},1)
      const m=result.metrics.find(m=>m.key===metric)
      assert.ok(m,id+' missing metric '+metric)
      assert.equal(m.unit,unit,id)
      return m.value
    }
    assert.ok(!close(read(r.defaults[input]),target),id+' already solved by default')
    assert.ok(prompt.endsWith('?'),id)
    assert.ok(!prompts.has(prompt)&&!notes.has(interpret)&&interpret.trim(),id)
    prompts.add(prompt);notes.add(interpret)
    if(c.integer)integer++
    if(values.length>1){
      distinct++
      assert.match(prompt,/both|two/i,id+' should disclose multiple settings')
    }
    for(const x of values){
      assert.ok(x>=c.min&&x<=c.max,id+' witness '+x)
      assert.ok(!c.integer||Number.isInteger(x))
      assert.equal(r.normalize({...r.defaults,[input]:x})[input],x,id)
      const model=read(x)
      assert.ok(close(model,target),id+' model '+model+' vs '+target)
      assert.ok(close(predict(x),target),id+' independent calculation '+predict(x)+' vs '+target)
      solutions++
    }
    // Exhaustive on the visible dial. The continuous solver is tested
    // separately. A plateau would be unsuitable for these finite prompts.
    const exact:number[]=[]
    const ticks=Math.round((c.max-c.min)/c.step)
    for(let i=0;i<=ticks;i++){
      const x=Number((c.min+c.step*i).toFixed(10))
      if(close(read(x),target))exact.push(x)
    }
    assert.deepEqual(exact,values,id+' omitted or inaccessible answer')
  }
  assert.equal(prompts.size,48);assert.equal(solutions,56);assert.equal(distinct,8);assert.equal(integer,2)
  t.diagnostic(solutions+' checked solutions across '+prompts.size+' targets, '+distinct+' dual solutions and '+integer+' integer settings')
})

test('A displayed target or matching estimate survives a change of units at the calculator’s display precision',async t=>{
  let inputs=0,outputs=0
  const display=(x:number,source:string,to:string)=>
    (magnitude(convertQuantity(x,source,to),11)+' '+to).trim()
  for(const [id,task] of Object.entries(targets)){
    const r=await loadRig(id)
    const c=r.controls.find(c=>c.key===task.input)!
    const metric=(x:number)=>r.solve({...r.defaults,[task.input]:x},1).metrics.find(m=>m.key===task.metric)!
    for(const x of references[id][0]){
      for(const u of unitChoices(c.unit)){
        const text=display(x,c.unit,u)
        const parsed=readSetting(c,text)
        assert.ok(parsed.value!==undefined,id+' input '+text)
        assert.ok(close(metric(parsed.value).value,task.target),id+' changed answer with '+text)
        inputs++
      }
    }
    const unit=readingUnit(id,metric(r.defaults[task.input]))
    for(const u of unitChoices(unit)){
      const text=display(task.target,unit,u)
      const parsed=parseQuantity(text,unit)
      assert.ok('value' in parsed&&close(parsed.value,task.target),id+' target '+text)
      outputs++
    }
  }
  assert.ok(inputs>=56&&outputs>=48)
  t.diagnostic(inputs+' input readings and '+outputs+' output readings entered with explicit units')
})
