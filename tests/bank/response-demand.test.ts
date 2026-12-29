import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,scenarioId,setupIds,simulate,type Item} from '../../src/bank'
import {comparable} from '../../src/bank/blueprint'

const forms=['A','B'] as const
const checks=[
  ['01-03','test1','exit',['-1','-0.5','-2','-0.8']],
  ['02-03','test1','apply',['16','24','35','40']],
  ['03-01','test2','exit',[]],
  ['04-01','test2','exit',['-4','6','10','14']],
  ['07-01','test2','exit',['36','64','26']],
  ['08-03','test2','apply',['14,6','17,7','11.8,5.8']],
  ['10-02','test1','mixed',['2','1','3.33333']],
  ['10-04','test2','apply',['10,8','9.66092,13.2667','11.4018,10.2']],
  ['11-02','test2','exit',['13.3333','15','16.6667']],
] as const
const equal=(actual:number,expected:number)=>assert.ok(Math.abs(actual-expected)<1e-9,[actual,expected].join(' ≠ '))
const numbers=(s:string)=>Array.from(s.matchAll(/-?\d+(?:\.\d+)?/g),m=>Number(m[0]))

test('nine ordinary families retain the opening conditions and answer sets, including both parcel diagrams',async()=>{
  for(const [skill,,slot,keys] of checks){
    const opening=await getItem(skill,slot)
    assert.deepEqual(setupIds(skill,slot).slice(0,2),[opening.id+':primary',opening.id+':alternate'])
    for(const form of forms){
      const old=new Set<string>(),recent=new Set<string>()
      for(let seed=0;seed<20;seed++){
        const q=await getItem(skill,slot,seed,form)
        assert.equal(q.id,opening.id)
        assert.ok(q.application)
        assert.ok(grade(q,q.key).correct)
        if(seed%5===2||seed%5===4){
          assert.equal(q.setup,'alternate')
          assert.equal(q.version,2)
          assert.ok(!comparable(opening,q))
          recent.add(scenarioId(q))
        }else if(q.setup==='workshop'){
          assert.equal(q.version,3)
          assert.ok(seed>1)
        }else{
          assert.equal(q.setup,'primary')
          if(q.kind==='fbd')old.add(q.stem.includes('accelerates left')?'left':'right')
          else old.add(String(q.key))
        }
      }
      assert.deepEqual(old,new Set(skill==='03-01'?['left','right']:keys))
      assert.equal(recent.size,2)
    }
  }
})

test('solutions and specific mistakes from a chapter paper cannot be copied into its new practice pair in either direction',async()=>{
  for(const [skill,source,slot] of checks){
    const paired=await Promise.all(forms.map(f=>getItem(skill,slot,2,f)))
    const [left,right]=paired
    assert.ok(!grade(left,right.key).correct&&!grade(right,left.key).correct)
    for(const variant of paired){
      const passed=new Set<number>()
      if(variant.kind==='design'){
        const {min,max}=variant.controls[0]
        for(let i=min;i<=max;i++)if(grade(variant,[String(i)]).correct)passed.add(i)
        assert.ok(passed.size)
      }
      for(const form of forms)for(let seed=0;seed<20;seed++){
        const sealed=await getItem(skill,source,seed,form)
        assert.notEqual(variant.id,sealed.id)
        assert.notEqual(variant.stem,sealed.stem)
        assert.notEqual(variant.solution,sealed.solution)
        for(const response of [sealed.key,...sealed.errors.map(e=>e.answer)])
          assert.ok(!grade(variant,response).correct)
        for(const response of [variant.key,...variant.errors.map(e=>e.answer)])
          assert.ok(!grade(sealed,response).correct)
        for(const i of passed)assert.ok(!grade(sealed,[String(i)]).correct)
      }
    }
  }
})

function reference(q:Item){
  const data=numbers(q.stem)
  switch(q.skill){
    case '01-03':{
      assert.ok(q.kind==='sketch')
      const [x,v,t,rest,u,s]=data
      assert.deepEqual(q.xs,[0,t,t+rest,t+rest+s])
      return q.xs.map(stamp=>x+v*Math.min(stamp,t)+u*Math.max(0,stamp-t-rest))
    }
    case '02-03':{
      assert.ok(q.figure?.kind==='table')
      const rows=q.figure.rows.map(pair=>pair.map(Number))
      const legs=rows.slice(1).map(([t,v],i)=>(t-rows[i][0])*(v+rows[i][1])/2)
      assert.ok(legs.some(x=>x<0)&&legs.some(x=>x>0))
      return [legs.reduce((x,y)=>x+y),legs.reduce((x,y)=>x+Math.abs(y),0)]
    }
    case '03-01':{
      const [weight,pull]=data
      assert.match(q.stem,/Two vertical springs.*each pull/)
      return [weight+(q.stem.includes('pull up')?-2:2)*pull]
    }
    case '04-01':{
      const [load,offset]=data
      assert.match(q.stem,/mm left/)
      assert.match(q.assumptions,/Counterclockwise.*upward.*positive/)
      const force=q.stem.includes('pulls up')?load:-load
      return [force,-offset*force/1000]
    }
    case '07-01':{
      const [rpm0,rpm1,dt,mm]=data
      const r=mm/1000
      const v0=2*Math.PI*r*rpm0/60,v1=2*Math.PI*r*rpm1/60
      return [(v0-v1)/dt,v1**2/r]
    }
    case '10-02':{
      const [mm2,v,rho]=data
      const litersPerSecond=mm2*v/1000
      return [litersPerSecond*60,litersPerSecond*rho/1000]
    }
    default:throw Error(q.id)
  }
}

test('coordinates, signed area, reactions, couples, acceleration and flow follow the displayed data on each form',async()=>{
  let cases=0
  for(const [skill,,slot] of checks)for(const form of forms){
    const q=await getItem(skill,slot,2,form)
    if(q.kind==='design')continue
    assert.ok('values' in q)
    const expected=reference(q)
    assert.equal(q.values.length,expected.length)
    expected.forEach((x,i)=>equal(q.values[i],x))
    assert.ok(grade(q,q.kind==='number'?String(expected[0]):expected.map(String)).correct)
    for(const e of q.errors){
      const result=grade(q,e.answer)
      assert.ok(!result.correct)
      assert.equal(result.pattern,e.pattern)
      assert.equal(result.feedback,e.clue)
    }
    cases++
  }
  assert.equal(cases,12)
})

test('compare every one of 190 settings to separate equilibrium, curve and thermal calculations',async()=>{
  let settings=0
  const pass:Record<string,number[][]>={
    '08-03':[[8,9],[25,26]],'10-04':[[57,58,59,60,61,62,63],[71,72]],'11-02':[[10],[15]]
  }
  for(const [skill,,slot] of checks)for(const [index,form] of forms.entries()){
    const q=await getItem(skill,slot,2,form)
    if(q.kind!=='design')continue
    const {min,max,step}=q.controls[0]
    assert.equal(step,1)
    const accepted:number[]=[]
    for(let s=min;s<=max;s++){
      const response=[String(s)]
      const [one,other]=simulate(q,response)
      let ok:boolean
      const data=numbers(q.stem)
      if(q.simulator==='mount'){
        const [load,c,pct,required,limit]=data
        const leastBolt=Math.max(load,s*(1-pct/100)+c*load)
        const greatestBolt=Math.max(load,s*(1+pct/100)+c*load)
        equal(one.value,leastBolt-load)
        equal(other.value,greatestBolt)
        ok=leastBolt-load>=required&&greatestBolt<=limit
        if(q.errors.some(e=>Number(e.answer)===s)){
          assert.ok(!ok)
          assert.ok(s-(1-c)*load>=required&&s+c*load<=limit,'nominal values alone miss the installation error')
        }
      }else if(q.simulator==='pump'){
        const [minFlow,maxHead,shutoff,fall,lift,rise]=data
        const flow=Math.sqrt((shutoff*(s/100)**2-lift)/(fall+rise))
        const head=shutoff*(s/100)**2-fall*flow**2
        equal(one.value,flow)
        equal(other.value,head)
        ok=flow>=minFlow&&head<=maxHead
      }else{
        assert.equal(q.simulator,'film')
        const [power,area,inlet,limit]=data
        equal(one.value,inlet+power/(area*s))
        equal(other.value,area*s)
        const capacity=area*(limit-inlet)
        ok=capacity*s>=power&&capacity*(s-1)<power
      }
      assert.equal(grade(q,response).correct,ok)
      if(ok)accepted.push(s)
      settings++
    }
    assert.deepEqual(accepted,pass[skill][index])
  }
  assert.equal(settings,190)
})

function* arrangements(rows:string[]):Generator<string[]>{
  if(!rows.length){yield [];return}
  for(const step of rows)for(const tail of arrangements(rows.filter(x=>x!==step)))yield [step,...tail]
}
test('changing the controller interface moves the time conversion across the feasibility check',async()=>{
  const opening=await getItem('02-04','mixed')
  const [early,late]=await Promise.all([2,7].map(i=>getItem('02-04','mixed',i,i===2?'A':'B')))
  for(const [q,index] of [[opening,-1],[early,1],[late,3]] as const){
    assert.ok(q.kind==='order'&&Array.isArray(q.key))
    const known=q.key.map(id=>q.choices.find(c=>c.id===id)!.label)
    assert.equal(known.findIndex(row=>row.startsWith('Convert')),index)
    assert.equal(Array.from(arrangements(q.key)).filter(a=>grade(q,a).correct).length,1)
    assert.equal(comparable(q,opening),index===-1)
    assert.equal(grade(q,q.errors[0].answer).feedback,q.errors[0].clue)
  }
})
