import test from 'node:test'
import assert from 'node:assert/strict'
import {loadRig} from '../../src/rigs'
import {eventGrid,level,plot,pointSeries} from '../../src/rigs/factory'

test('references preserve both limits at a jump and every point on a return',()=>{
  const samples=pointSeries('Response',[[0,1],[2,0],[2,3],[3,4],[1,7]])
  const [ref,signal]=plot('Response','Station','mm','Force','N',[level('Limit',3),samples]).series
  assert.deepEqual(ref.points,[[0,3],[2,3],[2,3],[3,3],[1,3]])
  assert.equal(signal,samples)
  assert.throws(()=>plot('Response','Station','mm','Force','N',[level('Limit',3)]),RangeError)
  assert.throws(()=>level('Limit',NaN),RangeError)
})

test('selected pump and circuit samples meet at the independently solved operating point',async()=>{
  const r=await loadRig('10-04')
  for(const speed of [50,83,100,110])for(const bypass of [0,25,91,100])
  for(const lossA of [.08,.12,.4])for(const lossB of [.12,.27,.55])for(const t of [0,.001,.37,1]){
    const result=r.solve({speed,bypass,lossA,lossB},t)
    const graph=result.plots[0]
    const [pump,system]=graph.series
    if(!t){
      assert.equal(graph.landmark,undefined)
      assert(graph.series.every(s=>s.points.every(([x,y])=>!x&&!y)))
      continue
    }
    const k=.015+1/(lossA**-.5+lossB**-.5+(bypass/100)*.18**-.5)**2
    const q=Math.sqrt(12/(.035+k))*speed*t/100
    const i=graph.landmark!.index
    assert(i>0&&i<pump.points.length-1)
    assert.equal(pump.points[i][0],system.points[i][0])
    assert.equal(graph.cursor,pump.points[i][0])
    assert.equal(result.metrics.find(m=>m.key==='flow')!.value,pump.points[i][0])
    for(const trace of [pump,system]){
      const [x,y]=trace.points[i]
      assert(Math.abs(x-q)<q*1e-13)
      assert(Math.abs(y-k*q*q)<y*1e-13)
      assert(trace.points.every(([v],j)=>!j||v>trace.points[j-1][0]))
    }
  }
})

test('a separating joint has matching bolt and pull samples with zero remaining clamp',async()=>{
  const r=await loadRig('08-03')
  for(const fraction of [.1,.25,.5])for(const preload of [0,4,12,16,22]){
    const graph=r.solve({fraction,preload}).plots[0]
    const threshold=preload/(1-fraction)
    if(threshold>32){assert.equal(graph.landmark,undefined);continue}
    const i=graph.landmark!.index
    const [bolt,clamp,pull]=graph.series.map(s=>s.points[i])
    assert(Math.abs(bolt[0]-threshold)<1e-12)
    assert(Math.abs(bolt[1]-pull[1])<1e-12)
    assert.equal(pull[0],pull[1])
    assert.equal(clamp[1],0)
  }
})

test('a marked event can move onto a grid point, between ticks or out of range',()=>{
  const mark=(x:number)=>eventGrid(0,1,10,x,'Point')
  for(const x of [0,.01,.3,.1+.2,.91,1]){
    const {landmark,trace}=mark(x)
    const line=trace('Value',z=>z**2)
    assert.deepEqual(line.points[landmark!.index],[x,x**2])
    assert.equal(line.points.filter(([z])=>Math.abs(z-x)<1e-12).length,1)
  }
  for(const x of [-.1,1.01])assert.equal(mark(x).landmark,undefined)
  assert.throws(()=>eventGrid(1,0,10,0,'Point'),RangeError)
  assert.throws(()=>eventGrid(0,1,0,0,'Point'),RangeError)
})

test('follow the load on the actual rail and on both orientations at the same off-grid position',async()=>{
  const r=await loadRig('06-03')
  for(const edge of [0,1])for(const position of [.28,.5,.73,1])for(const t of [0,.203,.5,.967,1]){
    const q=r.solve({position,edge},t),[moving,span]=q.plots
    const i=moving.landmark!.index
    const x=t*position
    const I=400*(edge?40:10)**2/12
    const y=100*(1000*x)**2*(1000-1000*x)**2/(3*200000*I*1000)
    assert.equal(span.landmark!.index,i)
    assert.equal(moving.series[edge].points[i][0],x)
    assert(Math.abs(moving.series[edge].points[i][1]-y)<1e-11)
    assert.equal(moving.series[edge].points[i][1],span.series[0].points[i][1])
    assert.deepEqual(moving.series[2].points[i],[x,.5])
  }
})

test('zero pin reaction, equal stage thresholds and thermal balance can fall between regular samples',async()=>{
  const support=await loadRig('04-02'),stage=await loadRig('04-04'),wall=await loadRig('11-03')
  for(const span of [2,3.7,4,4.413,6]){
    const p=support.solve({span,load:325}).plots[0]
    assert.deepEqual(p.series.map(s=>s.points[p.landmark!.index]),[[span,0],[span,325]])
  }
  for(const mu of [.15,.3,.4,.525,.82]){
    const p=stage.solve({mu,load:600,height:2}).plots[0]
    const x=4-(2*800*mu-400)/600
    if(x>4){assert.equal(p.landmark,undefined);continue}
    const [a,b]=p.series.map(s=>s.points[p.landmark!.index])
    assert(Math.abs(a[0]-x)<1e-13)
    assert(Math.abs(a[1]-b[1])<1e-10)
  }
  for(const surroundings of [-25,-1,0,35.6,120]){
    const p=wall.solve({surroundings}).plots[0]
    for(const s of p.series)assert.deepEqual(s.points[p.landmark!.index],[surroundings,0])
  }
})
