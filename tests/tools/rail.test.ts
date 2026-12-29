import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bending} from '../../src/tools/mechanics/beam'
import {beam} from '../../src/rail/model'
import {cameraFrame,copyRail,railReading,applyReading,turnSection,rotationNote,railWorkspace,railPath,type CopiedRail} from '../../src/tools/rail'
import {evaluate,starting} from '../../src/tools/engine'
import {surfaceFor} from '../../src/core/surfaces'
import {transferable} from '../../src/core/records'
import {loadRig} from '../../src/rigs'
const point=bending.cases.find(c=>c.id==='simple-point')!
const camera=point.examples.findIndex(e=>e.label==='Camera rail')
const reference=point.examples[camera].values
const near=(x:number,y:number)=>assert(Math.abs(x-y)<=4e-14*Math.max(Math.abs(x),Math.abs(y)),x+' vs '+y)

test('turning a beam exchanges the physical lengths exactly and keeps the display scales',()=>{
  for(const c of bending.cases){
    const d=starting(c)
    d.values.width={text:'0.04 m',unit:'m'}
    d.values.depth={text:'1',unit:'cm'}
    const original=evaluate(c,d)
    const turn=turnSection(d,original.values)
    const after=evaluate(c,turn)
    assert.equal(after.fields.width.unit,'m')
    assert.equal(after.fields.depth.unit,'cm')
    assert.equal(after.values.width,10)
    assert.equal(after.values.depth,40)
    assert.match(rotationNote(c,after.values,original.values,true)!,/one sixteenth/)
    assert.deepEqual(after.prior,original.result)
    const again=turnSection(turn,after.values)
    assert.deepEqual(again.baseline,original.values)
    assert.deepEqual(again.values,d.values)
    assert.deepEqual(evaluate(c,again).result,original.result)
    assert.equal(rotationNote(c,{...after.values,span:4},original.values,true),undefined)
  }
  const square={...reference,width:10,depth:10}
  assert.match(rotationNote(point,square,square,true)!,/square/)
  assert.match(rotationNote(point,square,square,false)!,/no bending/)
})
test('only the actual two camera sections and matching physical boundary conditions can cross models',()=>{
  assert.equal(cameraFrame(reference)?.edge,0)
  assert.equal(cameraFrame({...reference,width:10,depth:40})?.edge,1)
  const incompatible:Record<string,number>[]=[{width:20,depth:20},{depth:10.000001},{modulus:201},{span:1.0001},{force:-0.1},
    {force:1},{position:1.01},{position:Number.NaN},{position:-.001}]
  for(const changes of incompatible){
    assert.equal(cameraFrame({...reference,...changes}),undefined)
    assert.equal(copyRail(reference,{...reference,...changes})?.baseline,null)
  }
  const target=surfaceFor('06-03',new URLSearchParams('from=beam'),'lab')
  assert.equal(target.key,railWorkspace)
  assert.equal(target.workshop,railPath)
  assert.equal(target.guided('explain'),'/lesson/06-03?step=explain&from=beam')
  assert.equal(surfaceFor('06-04',new URLSearchParams('from=beam'),'lab').source,'lab')
  for(const from of ['calculator','lab','rail','lesson']){
    assert.notEqual(surfaceFor('06-03',new URLSearchParams('from='+from),'lab').key,target.key)
  }
})
test('the copied position, comparison and paused frame survive a round trip through the real rig',async()=>{
  const rig=await loadRig('06-03')
  const d=starting(point,camera)
  d.baseline={...reference}
  d.display['i.position']='ft'
  for(const edge of [false,true])for(const a of [0,1e-17,0.13,0.5,0.79,0.9999999,1]){
    const initial={...reference,position:a,width:edge?10:40,depth:edge?40:10}
    const run:CopiedRail=copyRail(initial,d.baseline)!
    const entry={key:railWorkspace,at:4,rev:'copy',value:run}
    assert(transferable(entry))
    assert(!transferable({...entry,key:'beam:06-04'}))
    assert(!transferable({...entry,value:{...run,values:{...run.values,position:2}}}))
    for(const t of [0,0.1,0.5,0.937,1]){
      const snapshot:CopiedRail={...run,t}
      const lab=rig.solve(snapshot.values,t)
      const calc=applyReading(point,d,snapshot)
      const current=evaluate(point,calc)
      assert.equal(current.fields.position.unit,'ft')
      assert.deepEqual(current.values,{...initial,position:a*t})
      assert.deepEqual(railReading(snapshot),{position:a*t,width:initial.width,depth:initial.depth})
      assert.equal(calc.baseline,d.baseline)
      for(const [from,to,factor] of [
        ['sag','under-load',1],['stress','stress',1],['I','inertia',1],['M','moment',1e3],
        ['left','left',1e3],['right','right',1e3]
      ] as const){
        const test=lab.metrics.find(r=>r.key===from)!.value
        const out=current.result!.readings.find(r=>r.key===to)!.value!
        assert(Number.isFinite(out))
        near(test,out*factor)
      }
    }
  }
})
test('beam deflection remains nonnegative and matches the analytic load reading next to a support',()=>{
  for(const a of [1e-19,1e-16,1e-14,1e-12,.01,.25,.75,.9999999,1-Number.EPSILON]){
    const state=beam(40,10,a)
    const EI=200e9*(.04*.01**3/12)
    near(state.sag,1000*100*(a*(1-a))**2/(3*EI))
    assert.equal(state.deflection(0),0)
    assert.equal(state.deflection(1),0)
    for(const x of [a/2,a,(a+1)/2])assert(state.deflection(x)>=0)
  }
})
