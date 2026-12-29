import test from 'node:test'
import assert from 'node:assert/strict'
import { createCanvas } from '@napi-rs/canvas'
import katex from 'katex'
import { loadRig } from '../../src/rigs'
import type { Rig, Values } from '../../src/rigs'
import { Axon } from '../../src/rigs/axon'
import { Plate } from '../../src/rigs/plate'

const chapters=['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']

// Reproducible sampling. Selectors only take integer indices.
let seed=893545
function random(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/2**32
}
function input(r:Rig,key:'min'|'max'|'random') {
  return Object.fromEntries(r.controls.map(c=>{
    if(key!=='random')return [c.key,c[key]]
    const n=Math.floor((c.max-c.min)/c.step+1e-6)
    return [c.key,Math.min(c.max,c.min+c.step*Math.floor(random()*(n+1)))]
  }))
}
function checkResult(r:Rig,v:Values,t:number) {
  const p=r.solve(v,t)
  assert.ok(p.metrics.length>=2)
  assert.equal(new Set(p.metrics.map(m=>m.key)).size,p.metrics.length)
  assert.ok(p.plots.length)
  assert.ok(p.description.length>20&&p.feedback.length>20)
  for(const m of p.metrics){
    assert.ok(Number.isFinite(m.value),r.id+' '+m.label)
    assert.ok(m.label&&Number.isInteger(m.digits))
  }
  for(const chart of p.plots){
    assert.ok(chart.title&&chart.xLabel&&chart.yLabel)
    if(chart.cursor!==undefined)assert.ok(Number.isFinite(chart.cursor))
    assert.ok(chart.series.length)
    let lower=Infinity,upper=-Infinity
    for(const s of chart.series) {
      assert.ok(s.label&&s.points.length>=2)
      if(chart.comparison)assert(chart.comparison.note)
      if(chart.comparison?.by!=='trace')assert.equal(s.points.length,chart.series[0].points.length,r.id+' · '+chart.title)
      if(!chart.comparison)assert(s.points.every(([x],i)=>x===chart.series[0].points[i][0]),r.id+' · '+chart.title+' · '+s.label+' is on a different grid')
      if(chart.landmark)assert(chart.landmark.label&&s.points[chart.landmark.index])
      for(const [x,y] of s.points){
        assert.ok(Number.isFinite(x)&&Number.isFinite(y),r.id+' '+chart.title)
        lower=Math.min(lower,x)
        upper=Math.max(upper,x)
      }
    }
    if(chart.cursor!==undefined)
      assert.ok(chart.cursor>=lower-1e-9&&chart.cursor<=upper+1e-9,r.id+' cursor outside '+chart.title)
  }
}
for(const chapter of chapters)for(let lesson=1;lesson<=4;lesson++){
  const id=chapter+'-0'+lesson
  test('Instrument '+id+' metadata, domains, experiments and accessible fallback',async()=>{
    const r=await loadRig(id)
    assert.equal(r.id,id)
    assert.ok(r.sources.every(s=>s.url.startsWith('https://')&&s.label))
    assert.ok(r.sources.length&&r.question&&r.assumptions&&r.limit&&r.sign&&r.instruction&&r.derive&&r.symbols&&r.counterexample)
    assert.ok(r.presets.length>=2&&r.controls.length)
    assert.ok(!katex.renderToString(r.formula,{throwOnError:true,strict:'error',trust:false}).includes('katex-error'))
    assert.equal(r.controls.length,new Set(r.controls.map(c=>c.key)).size)
    assert.deepEqual(r.defaults,r.normalize({}))
    assert.deepEqual(r.solve(r.defaults),r.solve({},1))
    const lo=input(r,'min'),hi=input(r,'max')
    for(const c of r.controls) {
      assert.ok(c.label&&c.min<c.max&&c.step>0)
      for(const z of [NaN,Infinity,-Infinity,c.min-c.step,c.max+c.step,...(c.options?[.5]:[])])
        assert.throws(()=>r.solve({[c.key]:z}),RangeError)
    }
    for(const t of [-.1,1.1,NaN])assert.throws(()=>r.solve({},t),RangeError)
    for(const v of [r.defaults,lo,hi,...r.presets.map(p=>p.values)]) {
      const before={...v}
      for(const t of [0,.39,1])checkResult(r,v,t)
      assert.deepEqual(v,before)
    }
    for(let i=0;i<96;i++)checkResult(r,input(r,'random'),random())
    // Opposite ends of different controls can interact. Exercise every
    // endpoint combination with every categorical state, including options
    // that are neither the initial nor the final item in their menu.
    const combinations=r.controls.reduce<Values[]>((rows,c)=>{
      const levels=c.options?c.options.map((_,i)=>i):[c.min,c.max]
      return rows.flatMap(v=>levels.map(n=>({...v,[c.key]:n})))
    },[{}])
    for(const values of combinations)for(const t of [0,.37,1])checkResult(r,values,t)
    const canvas=createCanvas(486,276),c=canvas.getContext('2d') as unknown as CanvasRenderingContext2D
    for(const v of [lo,r.defaults,hi])for(const view of ['machine','diagram'] as const) {
      const t=v===lo?0:v===hi?.49:1
      c.clearRect(0,0,486,276)
      r.draw(c,486,276,v,t,{view,baseline:r.defaults,reduced:v===lo,azimuth:v===lo?45:12,explode:v===hi?1:0})
      const data=c.getImageData(0,0,486,276).data
      let dark=0
      for(let i=0;i<data.length;i+=4)if(data[i]<128&&data[i+3]>0)dark++
      assert.ok(dark>180,'No usable drawing '+id)
      assert.equal(c.getTransform().a,1)
      assert.equal(c.globalAlpha,1)
    }
    if(lesson===4) {
      assert.ok(r.challenge)
      const task=r.challenge
      assert.ok(task.review.length>80)
      assert.ok(task.check(task.answer).pass,task.check(task.answer).reason)
      assert.ok(task.check(task.alternate,true).pass,task.check(task.alternate,true).reason)
      assert.ok(![lo,hi,r.defaults].every(v=>task.check(v).pass))
      assert.ok(![lo,hi,r.defaults].every(v=>task.check(v,true).pass))
      assert.throws(()=>task.check({[r.controls[0].key]:NaN}),RangeError)
    }
  })
}
test('Axonometric projection is an orthonormal camera at every allowed heading',()=>{
  const c=createCanvas(360,220).getContext('2d') as unknown as CanvasRenderingContext2D
  for(const azimuth of [12,24,45]) {
    const p=new Plate(c,360,220,{azimuth}),a=new Axon(p)
    const axes=[a.horizontal,a.vertical,a.eye]
    for(const u of axes)for(const v of axes)
      assert.ok(Math.abs(u.reduce((sum,x,i)=>sum+x*v[i],0)-(u===v?1:0))<1e-12)
  }
})
test('Unknown rigs never silently open a different lesson',async()=>{
  await assert.rejects(loadRig('06-09'),RangeError)
  await assert.rejects(loadRig('99-01'),RangeError)
})
