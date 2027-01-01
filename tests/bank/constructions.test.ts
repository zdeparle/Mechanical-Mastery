import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem,grade,scenarioId,setupId,setupIds,setupLabel,slots,type Item,type Slot} from '../../src/bank'
import {checkCard,checkIndex} from '../../src/bank/checks'
import {reviews} from '../../src/bank/checks/reviews'
import {reviewExpected} from './review-cycle'
import {practiceProfile,isPracticeSlot} from '../../src/bank/blueprint'
import {hasWorkshop} from '../../src/bank/scenario'
import {skills} from '../../src/course/catalog'

const forms=['A','B'] as const
const exercises=Object.entries(checkIndex).map(([id,[setup,source,title]])=>({
  id,skill:id.slice(0,5),slot:id.slice(6) as Slot,setup,source,title
}))
const near=(actual:number,expected:number)=>assert.ok(Math.abs(actual-expected)<1e-9,actual+' ≠ '+expected)
function numbers(text:string){
  return Array.from(text.replaceAll('−','-').matchAll(/-?\d+(?:\.\d+)?/g),x=>Number(x[0]))
}

// Read only the printed statement and tables. Derive each reference before
// consulting the stored answer, the grader or a suggested wrong response.
function reference({id,stem,figure}:Pick<Item,'id'|'stem'|'figure'>):number[]{
  const [a,b,c,d,e]=numbers(stem)
  const table=figure?.kind==='table'?figure.rows.flat().filter(t=>Number.isFinite(Number(t))).map(Number):[]
  switch(id){
    case '01-02-exit':{
      const theta=(stem.includes('with the horizontal')?90-b:b)*Math.PI/180
      const horizontal=a*Math.tan(theta)
      return [Math.hypot(a,horizontal)]
    }
    case '01-03-apply':{
      assert.ok(a<c&&d<0&&b>0)
      const time=(c-a)/(b+Math.abs(d))
      near(a+time*b,c+time*d)
      return [time]
    }
    case '02-02-apply':return [a+c*(b/1000)]
    case '02-04-exit':{
      // Integrate the three trapezoids in ms × mm/s. Preserve the
      // specified decimal rather than submitting binary roundoff.
      const dt=[a,b,c].map(x=>Math.round(x*1000)),peak=Math.round(d*1000)
      const v=[0,peak,peak,0]
      return [dt.reduce((s,t,i)=>s+t*(v[i]+v[i+1]),0)/2e6]
    }
    case '03-02-apply':{
      assert.ok(b*c<0)
      return [(a*c-a*b)/d]
    }
    case '03-02-exit':{
      // Solve for a nonnegative net north component, then put back the disturbance.
      const motor=a*(b+Math.sqrt(d*d-(c/a)**2))
      assert.ok(motor>a*b)
      assert.notEqual(motor,a*d)
      near(Math.hypot(c/a,motor/a-b),d)
      return [motor]
    }
    case '03-03-apply':{
      let work=0
      for(let i=0;i<100;i++)work+=b*(i+.5)/100*a/1e5
      return [work]
    }
    case '04-01-exit':{
      assert.equal(b,c)
      const x=stem.includes('right, the lower')?b:-b
      // Shift the reference to midway between the two force lines.
      return [-(a/2000)*x-(a/-2000)*-x]
    }
    case '05-01-exit':{
      const left=1000*b*(1-c/a)
      return [(1000*b-left)*4/(Math.PI*d*d)]
    }
    case '05-03-apply':{
      const [x,f,y,g]=table
      const k=(g-f)/(y-x)
      near(f-k*x,g-k*y)
      assert.ok(Math.abs(f-k*x)>.01)
      return [k]
    }
    case '05-03-debug':{
      assert.ok(d>c)
      const loadAtContact=a*c
      return [loadAtContact+(a+b)*(d-c)]
    }
    case '05-04-apply':{
      const polar=(diameter:number)=>Math.PI*(diameter/2)**4/2
      return [polar(b)/polar(a)]
    }
    case '06-01-apply':{
      let moment=a
      for(let i=0;i<100;i++)moment+=d/100*(b+(c-b)*(i+.5)/100)
      return [moment]
    }
    case '06-02-apply':return [[-b/2,b/2].reduce((total,y)=>total+a*y*y,0)]
    case '06-02-exit':{
      const centroid=b-c*(d-b)/(a-c)
      near((a-c)*centroid+c*d,a*b)
      assert.ok((centroid-b)*(d-b)<0)
      return [centroid]
    }
    case '07-02-apply':{
      // Choose a trial angular speed. Infer inertia from kinetic energy.
      const v=c/1000*12
      return [2*(a*.5*b/1000*v*v)/12**2]
    }
    case '07-02-exit':{
      const [torque,alpha,other,beta]=table
      const drag=(torque*beta-other*alpha)/(beta-alpha)
      assert.ok(drag>0)
      near((torque-drag)/alpha,(other-drag)/beta)
      return [(other-drag)/beta]
    }
    case '07-03-apply':{
      const deflection=.001,force=c*b
      const period=2*Math.PI*Math.sqrt(a*deflection/force)
      return [1/period]
    }
    case '07-04-exit':{
      let low=0,high=10
      for(let step=0;step<70;step++){
        const mid=(low+high)/2
        if(a*Math.exp(b*mid)>c)low=mid
        else high=mid
      }
      return [high]
    }
    case '07-04-apply':{
      const omega=-Math.log(c/100)/(a*b)
      const elapsed=-Math.log(e/100)/(omega*d)
      near(Math.exp(-omega*d*elapsed),e/100)
      return [elapsed]
    }
    case '08-02-apply':return [b/c-a/c]
    case '08-02-exit':{
      const initial=b/(c*(a/1000)),loss=initial-1000*e
      assert.ok(loss>0)
      return [loss/d] // N divided by kN/mm gives μm
    }
    case '08-04-exit':{
      assert.ok((1-d)*c>b)
      const stress=(load:number)=>Math.max(load,b+d*load)*1000/a
      return [(stress(c)-stress(0))/2]
    }
    case '09-03-apply':{
      const load=(at:number)=>b*d+e*at
      let work=0
      for(let i=0;i<100;i++)work+=load((i+.5)/100)*c/1e5
      return [a+work]
    }
    case '10-01-apply':{
      const area=.02
      const weight=(c-a)*1000*area
      return [weight/d/(area*b/1000)]
    }
    case '10-03-apply':{
      const massPerMinute=b*c/1000
      const workPerMinute=massPerMinute*9.81*a
      return [workPerMinute/60*100/d]
    }
    case '11-04-exit':{
      const tau=c/d,steady=a+e*tau
      const power=d*(steady-b)
      assert.ok(power>0)
      return [power]
    }
    case '12-01-exit':{
      const intercept=b+c*a
      return [intercept/c]
    }
    case '12-02-apply':{
      const microns=table.map(x=>Math.round(x*1000))
      const gaps=Array.from({length:16},(_,mask)=>{
        let sum=0
        for(let j=0;j<4;j++)sum+=(j===0?1:-1)*(microns[2*j]+((mask>>j)&1?1:-1)*microns[2*j+1])
        return sum
      })
      return [(Math.max(...gaps)+Math.min(...gaps))/2000,(Math.max(...gaps)-Math.min(...gaps))/2000]
    }
    case '12-02-exit':return [Math.sqrt(a*a+(-b)**2)]
    case '12-03-exit':{
      const [small,x,large,y]=table
      assert.ok(x<a&&a<y&&large>small)
      return [Math.min(...[[small,x],[large,y]].filter(([,reach])=>reach>=a).map(([dia])=>dia/2))]
    }
    case '12-03-apply':{
      let minimum=Infinity
      const [stock,tol,cut,offset]=[a,b,c,d].map(x=>Math.round(x*1000))
      for(const width of [stock-tol,stock+tol])for(const center of [-offset,offset]){
        minimum=Math.min(minimum,center-cut/2+width/2,width/2-center-cut/2)
      }
      return [minimum/1000]
    }
    case '12-03-debug':{
      // Enumerate permitted nominal sizes on a 0.001 mm grid and test
      // both faces at every combination of limiting width and shift.
      for(let i=0;i<5000;i++){
        const nominal=a+i/1000
        if([-c,c].every(change=>[-d,d].every(shift=>
          (nominal+change-a)/2-shift>=b-1e-10&&(nominal+change-a)/2+shift>=b-1e-10)))return [nominal]
      }
      throw Error('No admissible stock width')
    }
    case '12-04-exit':{
      const [x,sx,y,sy]=table
      return [Math.sqrt((y-x)**2/(sx*sx+sy*sy))]
    }
    default:throw Error('No reference for '+id)
  }
}

test('the 35 new practice pairs each have two reachable scenarios on each form and unchanged opening seeds',async()=>{
  assert.equal(exercises.length,35)
  const observed=new Set<string>()
  for(const {skill,slot,id,title,setup} of exercises){
    assert.ok(isPracticeSlot(slot))
    const profile=practiceProfile(skill,slot)
    const expected=new Set(setupIds(skill,slot))
    assert.ok(expected.has(id+':'+setup))
    for(const form of forms){
      const seen=new Map<string,Set<string>>()
      for(let seed=0;seed<20;seed++){
        const q=await getItem(skill,slot,seed,form)
        const problems=seen.get(setupId(q))??new Set<string>()
        problems.add(scenarioId(q))
        seen.set(setupId(q),problems)
        if(q.setup!==setup)continue
        assert.ok(seed>=2)
        assert.equal(q.id,id)
        assert.equal(checkCard(q)?.[2],title)
        assert.equal(setupLabel(q),title)
        assert.equal(q.version,setup==='workshop'?3:2)
        assert.equal(q.purpose,profile.purpose)
        assert.equal(q.difficulty,profile.difficulty)
        assert.equal(q.seconds,profile.seconds)
        assert.ok(q.application)
        assert.equal(setupId(q),id+':'+setup)
        observed.add(setupId(q))
      }
      assert.deepEqual(new Set(seen.keys()),expected)
      assert.equal(seen.get(id+':'+setup)?.size,2,id)
    }
  }
  assert.equal(observed.size,35)
})

test('the workshop allowlist is restricted to exact registered practice keys',async()=>{
  const listed=exercises.filter(r=>r.setup==='workshop').map(r=>r.id)
  for(const [id,[branch]] of Object.entries(reviews))if(branch==='workshop')listed.push(id)
  const newThird=['01-04-debug','02-02-exit','03-04-apply','04-01-mixed']
  listed.push(...newThird,'05-04-apply','07-04-apply','10-04-apply','11-02-exit')
  const actual:string[]=[]
  for(const {id} of skills)for(const slot of slots){
    const allowed=hasWorkshop(id,slot)
    assert.equal(allowed,listed.includes(id+'-'+slot))
    if(!allowed)continue
    assert.ok(isPracticeSlot(slot))
    actual.push(id+'-'+slot)
    assert.equal(setupIds(id,slot).length,3)
    for(const form of forms)for(const seed of [0,1,2,3,4,5,6,8,9,11,13,18,19,20,103]){
      const q=await getItem(id,slot,seed,form)
      const expected=newThird.includes(q.id)?[5,8].includes(seed%12):
        Object.hasOwn(reviews,q.id)?reviewExpected(q.id,seed,form):seed%5===3
      assert.equal(q.setup==='workshop',expected,q.id+' '+form+' '+seed)
    }
  }
  assert.deepEqual(actual.sort(),listed.sort())
  assert.ok(!hasWorkshop('04','01-exit'))
  assert.ok(!hasWorkshop('04-01','exit:workshop'))
  assert.ok(!hasWorkshop('__proto__','apply'))
})

test('independent balances reconstruct 68 numerical answers and the table reactions of both force diagrams',async()=>{
  let calculated=0,diagrams=0
  for(const {skill,slot,setup} of exercises)for(const form of forms){
    const q=await getItem(skill,slot,setup==='workshop'?3:2,form)
    assert.ok(grade(q,q.key).correct)
    if(q.kind==='fbd'){
      const [weight,run,rise,tension]=numbers(q.stem)
      const up=q.stem.includes('above')?1:-1
      const normal=weight-up*tension*rise/Math.hypot(run,rise)
      const cord=q.choices.find(c=>c.label.startsWith('Cord tension'))!
      near(cord.dy*tension+normal,weight)
      near(cord.dx,-up*run/Math.hypot(run,rise))
      assert.ok(normal>0&&q.solution.includes(normal+' N'))
      diagrams++
    }else{
      const expected=reference(q)
      assert.ok(q.kind==='number'||q.kind==='vector')
      assert.equal(q.values.length,expected.length)
      expected.forEach((x,i)=>near(q.values[i],x))
      assert.ok(grade(q,q.kind==='number'?String(expected[0]):expected.map(String)).correct,q.id)
      calculated++
    }
    for(const entry of q.errors){
      const g=grade(q,entry.answer)
      assert.ok(!g.correct)
      assert.equal(g.feedback,entry.clue)
      assert.equal(g.pattern,entry.pattern)
    }
  }
  assert.equal(calculated,68)
  assert.equal(diagrams,2)
})

test('every paired calculation rejects every answer and specific distractor from its assessment, in both directions',async()=>{
  for(const {skill,slot,source,setup} of exercises){
    const [first,other]=await Promise.all(forms.map(f=>getItem(skill,slot,setup==='workshop'?3:2,f)))
    if(first.kind==='fbd')continue // Arrow IDs are shuffled. The diagram test checks labels and all subsets.
    assert.ok(!grade(other,first.key).correct&&!grade(first,other.key).correct)
    for(const form of forms)for(let seed=0;seed<20;seed++){
      const paper=await getItem(skill,source,seed,form)
      for(const task of [first,other]){
        assert.notEqual(paper.id,task.id)
        assert.notEqual(paper.stem,task.stem)
        for(const reply of [paper.key,...paper.errors.map(e=>e.answer)])assert.ok(!grade(task,reply).correct,task.id+' '+reply)
        for(const reply of [task.key,...task.errors.map(e=>e.answer)])assert.ok(!grade(paper,reply).correct,paper.id+' '+reply)
      }
    }
  }
})
