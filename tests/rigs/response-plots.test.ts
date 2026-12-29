import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {Values} from '../../src/rigs/types'
import {loadRig} from '../../src/rigs'
import {probeFor,seek} from '../../src/core/inverse'
import {targets} from '../../src/course/targets'

test('a damping search returns a setting that also reproduces the steady displacement on the full frequency sweep',async()=>{
  const id='07-04',rig=await loadRig(id),g=targets[id]
  const {control,point}=probeFor(rig,rig.defaults,1,g.input,g.metric)
  const result=await seek(control,point,g.target,new AbortController().signal,rig.defaults[g.input])
  assert.equal(result.matches.length,1)
  const {x,y}=result.matches[0]
  const v:Values={...rig.defaults,damping:x}
  const answer=rig.solve(v)
  const force=v.force,k=1000*v.stiffness,r=2*Math.PI*v.frequency*Math.sqrt(v.mass/k)
  const amplitude=1000*force/(k*Math.hypot(1-r*r,2*x*r))
  assert(Math.abs(amplitude-y)<1e-12)
  const hz=v.frequency
  v.frequency+=.1
  const traces=answer.plots
  assert.equal(traces,answer.plots)
  assert.equal(traces[1].cursor,hz)
  for(const trace of traces[1].series){
    const reading=trace.points.find(([f])=>f===hz)
    assert(reading&&Math.abs(reading[1]-amplitude)<1e-12)
  }
  assert.equal(traces[0].cursor,100)
  assert.deepEqual(JSON.parse(JSON.stringify(answer)).plots,traces)
})

test('reading a free response before its plots preserves the release and optional fit at the same time',async()=>{
  const rig=await loadRig('07-03')
  for(const trace of [0,1]){
    const v:Values={...rig.defaults,damping:.08,trace}
    const run=rig.solve(v,.5)
    const position=run.metrics.find(m=>m.key==='offset')!
    const fit=run.metrics.find(m=>m.key==='fit')
    assert.equal(!!fit,!!trace)
    v.amplitude*=2
    const [data]=run.plots
    assert.equal(data,run.plots[0])
    assert.equal(data.cursor,60)
    assert.equal(data.series.length,3+trace)
    const model=data.series[0].points
    assert(Math.abs(model[0][1]-rig.defaults.amplitude)<1e-12)
    assert(Math.abs(model.find(([t])=>t===60)![1]-position.value)<1e-12)
    if(fit){
      const target=data.series[1].points
      const mse=model.reduce((s,[,v],i)=>s+(v-target[i][1])**2,0)/target.length
      assert(Math.abs(Math.sqrt(mse)-fit.value)<1e-12)
    }
  }
})
