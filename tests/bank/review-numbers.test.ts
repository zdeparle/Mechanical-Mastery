import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,isPracticeSlot,scenarioId,setupId,setupLabel,setupIds,type Item,type Slot} from '../../src/bank'
import {practiceProfile} from '../../src/bank/blueprint'
import {reviews} from '../../src/bank/checks/reviews'
import {sameResponse} from '../../src/core/exposure'

const near=(x:number,y:number,description:string)=>assert.ok(Math.abs(x-y)<1e-8,description+' '+x+' ≠ '+y)
const values=(s:string)=>Array.from(s.matchAll(/\d+(?:\.\d+)?/g),match=>Number(match[0]))
const forms=['A','B'] as const

// Read the stated observations back and check the result by substitution,
// including signs, units, physical feasibility and conditions at equality.
function reference(q:Item) {
  assert.ok(q.kind==='number')
  const [x]=q.values
  const [a,b,c,d,e]=values(q.stem)
  const verify=(l:number,r:number)=>near(l,r,q.id+' '+q.stem)
  switch(q.id){
    case '01-01-exit':verify(x*1000*c/3600,b-a);break
    case '01-02-debug':
      assert.equal(x<0,q.stem.includes('pulls left'))
      verify(Math.hypot(x,b),a)
      break
    case '01-04-debug':verify(x+9.8*b,q.stem.includes('down at')?-a:a);break
    case '02-01-apply':verify((x-a)/(e-b),(c-x)/(d-e));break
    case '02-02-exit':
      verify(b,2*c*x)
      assert.ok(x>d&&x<e)
      break
    case '03-03-exit':verify(b*b+2*x/a,c*c);break
    case '04-04-apply':verify(x*b*9.81,a);assert.ok(x>0);break
    case '04-04-debug':verify(a*x,c*d);assert.ok(x<b/2&&c<a*.5);break
    case '05-01-apply':verify(x*a*b,q.stem.includes('compression')?-c:c);break
    case '05-01-debug':verify(b*x/1000,a);break
    case '05-02-apply':verify(x*1e-6*b*1000,a);break
    case '06-01-mixed':
      assert.ok(2*c<a)
      verify(x,b*(a/2)-b*(a/2-c))
      break
    case '08-03-exit':
      verify(c+x*(b-a),d)
      assert.ok(x>0&&x<1&&c>a&&d>b)
      break
    case '08-04-apply':verify(x/c+(a+b)/(2*d),e);assert.ok(x>(b-a)/2);break
    case '09-03-debug':verify(x,c*(b-a)+d*(a-b));break
    case '09-04-apply':verify((b-a)/c,b/x);assert.ok(x>c);break
    case '09-04-exit':verify((c-x)/d,a/b);assert.ok(x>0&&x<c);break
    case '10-01-exit':verify(b*9.81*x,a*1000);break
    case '10-02-apply':verify(Math.PI*a**2*b/4,Math.PI*x**2*c/4);assert.ok(x>0&&x<a);break
    case '10-02-exit':verify(c+e*(a-x)/(60*b),d);assert.ok(x>0);break
    case '10-04-exit':verify(a+x*b*b,c);break
    case '11-01-apply':verify(x-a*c-a*d-a*e,b);break
    case '11-01-exit':verify(b+a*(x+d),c);assert.ok(x>0);break
    case '12-01-apply':verify(b+x/1000,a);break
    case '12-02-debug':verify(x/1000-a,b);break
    default:throw Error('Missing independent calculation for '+q.id)
  }
}

test('the numerical follow-ups can be solved from the given data and keep held-out responses private',async t=>{
  const next=new Set<string>()
  let checked=0,pairs=0
  for(const [id,[setup,origin,title,comparison]] of Object.entries(reviews)){
    const skill=id.slice(0,5),slot=id.slice(6) as Slot
    const initial=await getItem(skill,slot,6)
    if(initial.kind!=='number')continue
    next.add(id)
    assert.ok(isPracticeSlot(slot))
    const profile=practiceProfile(skill,slot)
    assert.ok(comparison.length>=35&&comparison.length<=160,id)
    const key=id+':'+setup
    const pair=new Map<string,Item>()
    const whole=new Set<string>()
    const sources=new Map<string,Item>()
    for(const form of forms){
      const seen=new Set<string>()
      for(let seed=0;seed<20;seed++){
        const old=await getItem(skill,origin,seed,form)
        sources.set(scenarioId(old),old)
        const q=await getItem(skill,slot,seed,form)
        whole.add(setupId(q))
        assert.equal(setupId(q)===key,[6,11].includes(seed%12),id)
        if(setupId(q)!==key)continue
        assert.ok(q.kind==='number')
        assert.equal(q.version,setup==='workshop'?3:2)
        assert.equal(setupLabel(q),title)
        assert.equal(q.difficulty,profile.difficulty)
        assert.equal(q.seconds,profile.seconds)
        assert.equal(q.purpose,profile.purpose)
        assert.equal(q.application,slot!=='concept')
        assert.ok(grade(q,q.key).correct)
        for(const r of q.errors){
          const miss=grade(q,r.answer)
          assert.ok(!miss.correct&&miss.pattern===r.pattern&&miss.feedback===r.clue,id)
        }
        reference(q)
        checked++
        seen.add(scenarioId(q))
        pair.set(scenarioId(q),q)
      }
      assert.equal(seen.size,2,id)
    }
    assert.deepEqual(whole,new Set(setupIds(skill,slot)))
    assert.equal(pair.size,2)
    const [left,right]=[...pair.values()]
    assert.ok(!sameResponse(left,right),id)
    assert.notEqual(left.solution,right.solution)
    for(const q of pair.values())for(const old of sources.values()){
      // The same slot can also host a different representation.
      if(old.kind!=='number')continue
      assert.notEqual(old.stem,q.stem)
      assert.notEqual(old.solution,q.solution)
      for(const [here,there] of [[q,old],[old,q]]){
        for(const response of [here.key,...here.errors.map(r=>r.answer)]){
          assert.ok(!grade(there,response).correct,here.id+' → '+there.id+' '+response)
        }
      }
      pairs++
    }
  }
  t.diagnostic(checked+' independent numerical checks, '+pairs+' bidirectional comparisons to held-out readings')
  assert.equal(next.size,25)
})
