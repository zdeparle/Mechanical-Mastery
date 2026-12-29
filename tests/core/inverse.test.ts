import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadRig} from '../../src/rigs'
import {beam} from '../../src/rail/model'
import {probeFor,seek,targetTolerance,type SearchResult} from '../../src/core/inverse'

// The under-camera sag equals C [4a(1-a)]² in mm at a=t·x on the 1 m span.
// Invert analytically, then keep only marks reached by the selected frame.
function railRoots(midspan:number,t:number,target:number){
  if(target<0||target>midspan)return []
  const d=Math.sqrt(1-Math.sqrt(target/midspan))
  return [...new Set([(1-d)/2,(1+d)/2])].filter(a=>a<=t+1e-10).map(a=>a/t)
}
function checkRail(found:SearchResult,C:number,t:number,target:number){
  const expected=railRoots(C,t,target)
  const label='sag '+target+' mm at t='+t+' with midspan '+C+' mm'
  assert.equal(found.limited,false,label)
  assert.equal(found.matches.length,expected.length,label)
  for(const [i,r] of found.matches.entries()){
    assert.ok(Math.abs(expected[i]-r.x)<1e-6,label)
    const a=t*r.x
    assert.ok(Math.abs(C*(4*a*(1-a))**2-target)<=targetTolerance(target),label)
    assert.ok(Math.abs(r.y-target)<=targetTolerance(target),label)
  }
}

test('A partial camera run can put both solutions or a tangent inside the last slider step',async()=>{
  const rail=await loadRig('06-03')
  for(const [t,target] of [[.501,3.12499],[.501,3.125],[.501,3.12497500005],[1,3.1249999],[.501,3.13]]){
    const {control,point}=probeFor(rail,rail.defaults,t,'position','sag')
    const result=await seek(control,point,target)
    checkRail(result,3.125,t,target)
    if(t===.501&&target===3.125)assert.ok(Math.abs(result.matches[0].x-.5/t)<1e-7)
    if(target===3.13)assert.ok(Math.abs(result.high!.y-3.125)<1e-10)
  }
})

test('Both beam orientations agree with the quadratic inverse across partial runs',async t=>{
  const r=await loadRig('06-03')
  const control=r.controls.find(c=>c.key==='position')!
  const frames=[.001,.1,.125,.27,.4,.49,.499,.4999,.5,.50001,.5001,.5005,.501,.50125,
    .502,.50248,.5025,.50251,.503,.505,.506,.5075,.51,.513,.53,.6,.67,.776,.8,.903,.995,.9999,1]
  let n=0
  for(const [b,h,C] of [[40,10,3.125],[10,40,.1953125]])for(const t of frames){
    const end=C*(4*t*(1-t))**2
    const physicalMax=t>=.5?C:end
    const trials=[0,.001,.1,.5,.93,.999,.9999,.99999,.999999,.99999999,1,1.000001,1.1].map(f=>C*f)
    const point=(x:number)=>({x,y:beam(b,h,t*x).sag})
    for(const target of [...trials,end]){
      // A target beyond the true maximum by less than numerical tolerance
      // admits a close reading even though the equation has no exact root.
      if(target>physicalMax&&target-physicalMax<=targetTolerance(target))continue
      checkRail(await seek(control,point,target),C,t,target)
      n++
    }
  }
  assert.ok(n>900)
  t.diagnostic(n+' analytic partial-run and orientation checks')
})

test('A jump can straddle an unattainable value, while whole teeth can skip a requested speed',async()=>{
  for(const [id,input,metric,goal] of [['06-01','cut','V',0],['08-01','driven','speed',-475]] as const){
    const rig=await loadRig(id)
    const {control,point}=probeFor(rig,rig.defaults,1,input,metric)
    const result=await seek(control,point,goal)
    assert.deepEqual(result.matches,[])
    assert.ok(result.below&&result.above)
    assert.ok(result.below.y<goal&&result.above.y>goal)
    assert.deepEqual(point(result.below.x),result.below)
    assert.deepEqual(point(result.above.x),result.above)
    if(id==='06-01'){
      assert.equal(result.below.y,-50)
      assert.equal(result.above.y,50)
    }else{
      assert.equal(result.evaluated,73)
      assert.equal(result.below.x,45)
      assert.equal(result.above.x,46)
    }
  }
})

test('Zero clamp spans many pulls and a diagram scale cannot change a physical sag',async()=>{
  const joint=await loadRig('08-03')
  const pull=probeFor(joint,joint.defaults,1,'load','clamp')
  const open=await seek(pull.control,pull.point,0)
  assert.ok(open.plateau&&!open.all)
  assert.deepEqual(open.matches.map(m=>m.x),[16,32])
  assert.ok(open.matches.every(m=>m.warning&&m.y===0))
  const rail=await loadRig('06-03')
  const scale=probeFor(rail,rail.defaults,1,'magnification','sag')
  assert.ok((await seek(scale.control,scale.point,3.125)).all)
  const wrong=await seek(scale.control,scale.point,1)
  assert.equal(wrong.matches.length,0)
  assert.equal(wrong.low?.y,wrong.high?.y)
})

test('An off-grid calculation can be the only available reading, an invalid seed never extends the domain',async()=>{
  const x0=0.321456
  const domain={min:0,max:1,step:0.01}
  const read=(x:number)=>x===x0?{x,y:8}:undefined
  for(const start of [undefined,-1,2,NaN,Infinity]){
    const result=await seek(domain,read,8,undefined,start)
    assert.equal(result.matches.length,0)
    assert.equal(result.evaluated,result.rejected)
  }
  const result=await seek(domain,read,8,undefined,x0)
  assert.deepEqual(result.matches,[{x:x0,y:8}])
  assert.equal(result.rejected,result.evaluated-1)
  assert.equal(result.all,false)
})

test('Both ends of the domain permit an unresolved turn inside the outer interval',async()=>{
  for(const peak of [.00123,.99877]){
    const point=(x:number)=>({x,y:(x-peak)**2})
    for(const delta of [0,0.00003,.001,.00123]){
      const result=await seek({min:0,max:1,step:.01},point,delta**2)
      const roots=[...new Set([peak-delta,peak+delta])]
      assert.equal(result.matches.length,roots.length)
      for(const [i,m] of result.matches.entries())assert.ok(Math.abs(m.x-roots[i])<1e-8)
    }
  }
})

test('An absent Darcy factor at zero leaves attainable laminar solutions below the first regular sample',async()=>{
  const pipe=await loadRig('10-03')
  const values={...pipe.defaults,flow:0}
  const {control,point}=probeFor(pipe,values,1,'flow','f')
  assert.equal(point(0),undefined)
  // Re = 4 Q /(πνD) and f = 64/Re. Convert Q from m³/s to L/min.
  for(const f of [0.5,1,4,50]){
    const Q=64*Math.PI*1e-6*.012*60000/(4*f)
    assert.ok(Q>0&&Q<.25)
    const result=await seek(control,point,f)
    assert.ok(result.rejected>=1)
    assert.equal(result.matches.length,1)
    assert.ok(Math.abs(result.matches[0].x-Q)<1e-10)
    assert.ok(Math.abs(result.matches[0].y-f)<1e-8)
  }
  const still=probeFor(pipe,values,0,'flow','f')
  const unavailable=await seek(still.control,still.point,1)
  assert.equal(unavailable.matches.length,0)
  assert.equal(unavailable.rejected,unavailable.evaluated)
})

test('Refinement near a missing interval keeps its two sides separate',async()=>{
  const domain={min:-1,max:1,step:0.01}
  const piecewise=(x:number)=>Math.abs(x)<.101?undefined:{x,y:Math.sign(x)*Math.abs(x)}
  const gap=await seek(domain,piecewise,0)
  assert.equal(gap.matches.length,0)
  assert.ok(gap.below&&gap.below.x<=-.101)
  assert.ok(gap.above&&gap.above.x>=.101)
  for(const x of [-.10101,.10101]){
    const r=await seek(domain,piecewise,x)
    assert.equal(r.matches.length,1)
    assert.ok(Math.abs(r.matches[0].x-x)<1e-8)
  }
})

test('Equal neighboring samples can straddle a turn, including a turn in the first interval',async()=>{
  const domain={min:0,max:1,step:.01}
  const vertex=.005
  const f=(x:number)=>({x,y:(x-vertex)**2})
  for(const radius of [0,1e-7,.0025,.005]){
    const exact=[...new Set([vertex-radius,vertex+radius])]
    for(const start of [undefined,...exact]){
      const result=await seek(domain,f,radius**2,undefined,start)
      assert.equal(result.plateau,false)
      assert.equal(result.matches.length,exact.length)
      for(const [i,row] of result.matches.entries())assert.ok(Math.abs(row.x-exact[i])<1e-8)
    }
  }
})

test('A hand entry next to the half-run maximum does not create a second camera position',async()=>{
  const rail=await loadRig('06-03')
  const {control,point}=probeFor(rail,rail.defaults,.5,'position','sag')
  const result=await seek(control,point,3.125,undefined,.99999997)
  checkRail(result,3.125,.5,3.125)
  assert.equal(result.matches[0].x,1)
})
