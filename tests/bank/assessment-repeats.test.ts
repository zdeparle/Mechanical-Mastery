import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {answerText,comparable,getItem,grade,scenarioId,setupId,setupIds,type Item} from '../../src/bank'
import {diameterCard} from '../../src/bank/ch12'
import {changedTasks,earlierQuestion,fingerprint,forms,savedSeeds} from './earlierAssessments'

const prior:Record<string,string>=JSON.parse(readFileSync(new URL('./earlierAssessments.json',import.meta.url),'utf8'))
const text=(q:Item)=>answerText(q,q.key)
const numbers=(s:string)=>(s.match(/\d+(?:\.\d+)?/g)??[]).map(Number)
const named=(q:Item,index:number)=>answerText(q,q.errors[index].answer)
const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-8,x+' differs from '+y)

test('all earlier measurements survive, including shuffled response IDs and specific feedback',async t=>{
  let retained=0,added=0,snapshots=0,checks=0
  assert.equal(Object.keys(prior).length,changedTasks.length)
  for(const task of changedTasks){
    const {skill,slot,cycle}=task
    const id=skill+'-'+slot
    const previous:Item[]=[],original=new Set<string>(),next=new Set<string>()
    for(const seed of savedSeeds)for(const form of forms){
      const old=earlierQuestion(task,seed,form)
      const q=await getItem(skill,slot,seed,form)
      previous.push(old)
      snapshots++
      original.add(scenarioId(old))
      next.add(scenarioId(q))
      assert.equal(q.id,old.id)
      assert.equal(setupId(old),setupId(q),id)
      assert.equal(q.application,old.application,id)
      assert.equal(q.seconds,old.seconds,id)
      assert.ok(comparable(old,q),id)
      assert.deepEqual(q.errors.map(e=>e.pattern),old.errors.map(e=>e.pattern),id)
      if(seed<cycle)assert.equal(scenarioId(q),scenarioId(old),id+' moved its original cycle')
      if(id==='12-01-diagnostic'&&q.version===2){
        assert.equal(old.version,1)
        assert.equal(q.setup,'primary')
        assert.equal(grade(old,q.key).correct,false)
        assert.equal(grade(q,old.key).correct,false)
      }else{
        assert.equal(q.version,old.version,id)
        assert.deepEqual(q.key,old.key,id)
        assert.deepEqual(q.errors.map(e=>e.answer),old.errors.map(e=>e.answer),id)
      }
      assert.equal(grade(old,old.key).feedback,old.solution,id)
      for(const problem of [old,q]){
        assert.ok(grade(problem,problem.key).correct,id)
        for(const e of problem.errors){
          const miss=grade(problem,e.answer)
          assert.equal(miss.correct,false,id)
          assert.equal(miss.feedback,e.clue,id)
          assert.equal(miss.pattern,e.pattern,id)
          checks++
        }
      }
    }
    assert.equal(fingerprint(previous),prior[id],id+' changed an issued record')
    assert.equal(original.size,task.original,id)
    assert.equal(next.size,task.total,id)
    for(const key of original)assert.ok(next.has(key),id+' dropped a reading')
    retained+=original.size
    added+=next.size-original.size
  }
  assert.equal(retained,80)
  assert.equal(added,58)
  t.diagnostic(snapshots+' old snapshots, '+checks+' error responses, '+retained+' original and '+added+' additional conditions')
})

test('the original clearance readings remain negative, the next two are positive, and a line-to-line fit gives zero',async()=>{
  const values=[-15,-25,-35,31,47,-35]
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem('12-01','diagnostic',seed,form)
    const [bore,pin]=numbers(q.stem)
    const clearance=values[seed%values.length]
    close((bore-pin)*1000,clearance)
    assert.equal(grade(q,clearance/1000+' mm').correct,true)
    assert.equal(grade(q,clearance+' μm').correct,true)
    assert.equal(q.version,clearance>0?2:1)
    assert.equal(grade(q,'0').correct,false)
    assert.equal(grade(q,String(-clearance)).pattern,'sign')
    assert.equal(grade(q,String(clearance/2)).pattern,'radius')
    assert.equal(grade(q,String(clearance/1000)).pattern,'prefix')
  }
  assert.deepEqual(setupIds('12-01','diagnostic'),['12-01-diagnostic:primary'])
  for(const n of [10000,25001,37020]){
    const exact=diameterCard(n,n)
    assert.equal(exact.opening,exact.pin)
    assert.equal(exact.clearance,0)
    assert.equal(diameterCard(n+1,n).clearance,1)
    assert.equal(diameterCard(n,n+1).clearance,-1)
  }
  assert.throws(()=>diameterCard(25000.1,25000),RangeError)
})

test('placement contrasts keep constant quantities fixed and require the opposite inference',async()=>{
  const directions=new Set<string>(),transfers=new Set<string>()
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const current=(id:string)=>getItem(id,'diagnostic',seed,form)
    const motion=await current('01-02')
    const x=motion.stem.includes('left')?'−':'+'
    const y=/down|below/.test(motion.stem)?'−':'+'
    assert.equal(text(motion),'('+x+', '+y+')')
    directions.add(text(motion))

    const energy=await current('09-03')
    const heat=/enters|absorbs/.test(energy.stem)?'positive':'negative'
    const work=/outward/.test(energy.stem)?'positive':'negative'
    assert.equal(text(energy),'Q '+heat+', W '+work)
    transfers.add(text(energy))

    const pressure=await current('09-02')
    const [t1,t2]=numbers(pressure.stem)
    const [p2,p1]=numbers(text(pressure))
    close(p2/p1,1+(t2-t1)/(t1+273.15))
    assert.match(pressure.assumptions,/absolute pressures/)
    const [part,base]=numbers(named(pressure,2))
    close(part/base,Math.abs(t2-t1)/(t1+273.15))

    if(seed%4<2)continue
    const strip=await current('05-01')
    const [a,b]=numbers(strip.stem)
    assert.equal(text(strip),'B, by a factor of '+(1/b)/(1/a))
    const tie=await current('05-03')
    const [l1,l2]=numbers(tie.stem)
    assert.equal(text(tie),l1/l2===2/5?'It falls to two fifths of its old value.':'It falls to two thirds of its old value.')
    const rotor=await current('07-02')
    const [r1,r2]=numbers(rotor.stem)
    const inertia=(r:number)=>.001*(r/1000)**2
    close(numbers(text(rotor))[0],100*inertia(r2)/inertia(r1))
    close(numbers(named(rotor,0))[0],100*r2/r1)
    const duct=await current('10-02')
    const [up,down]=numbers(duct.stem)
    assert.equal(text(duct),up/down===.5?'It falls to half of the original.':'It falls to one third of the original.')
    const thermal=await current('11-04')
    const [initial,ambient]=numbers(thermal.stem)
    assert.ok(initial<ambient)
    assert.equal(text(thermal),ambient+' °C')
    assert.equal(named(thermal,2),(initial+ambient)/2+' °C')
  }
  assert.equal(directions.size,4)
  assert.equal(transfers.size,4)
})

test('the comparison records change the winning action while preserving the reason behind each distractor',async()=>{
  const winners=new Map<string,Set<string>>()
  for(const skill of ['01-02','03-03','11-03'])for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem(skill,'exam',seed,form)
    assert.ok(q.figure?.kind==='table')
    const data=q.figure.rows
    const label=setupId(q)
    const answer=text(q)
    const seen=winners.get(label)??new Set<string>()
    seen.add(answer)
    winners.set(label,seen)
    if(seed<12)continue
    if(skill==='01-02'&&q.setup==='alternate'){
      const [,tx,ty]=data[0]
      const errors=data.slice(1).map(([name,x,y])=>({name,x:Math.abs(Number(x)-Number(tx)),y:Math.abs(Number(y)-Number(ty))}))
      const shallowX=errors.toSorted((u,v)=>u.x-v.x)[0]
      const shallowY=errors.toSorted((u,v)=>u.y-v.y)[0]
      assert.equal(named(q,0),'Stop '+shallowX.name)
      assert.equal(named(q,1),'Stop '+shallowY.name)
      close(Math.hypot(shallowX.x,shallowX.y),Math.hypot(shallowY.x,shallowY.y))
    }
    if(skill==='01-02'&&q.setup==='primary'){
      const [x]=data.toSorted((a,b)=>Math.abs(+b[1])-Math.abs(+a[1]))
      const [sum]=data.toSorted((a,b)=>+b[1]+ +b[2]-Number(a[1])-Number(a[2]))
      assert.equal(named(q,0),'Frame '+x[0])
      assert.equal(named(q,1),'Frame '+sum[0])
    }
    if(skill==='03-03'){
      const score=data.map(([name,x,y,z])=>({name,rate:z===undefined?+x:+z,seconds:z===undefined?+y:+y-Number(x)}))
      const [peak]=score.toSorted((a,b)=>b.rate-a.rate)
      assert.equal(named(q,0),'Interval '+peak.name)
      if(q.setup==='primary'){
        const [longest]=score.toSorted((a,b)=>b.seconds-a.seconds)
        assert.equal(named(q,1),'Interval '+longest.name)
      }else{
        const pair=score.filter(r=>named(q,2).split(' ').includes(r.name))
        assert.equal(pair.length,2)
        assert.equal(pair[0].rate,-pair[1].rate)
        assert.notEqual(pair[0].seconds,pair[1].seconds)
      }
    }
    if(skill==='11-03'){
      const a=data.map(([,surface,wall])=>Math.abs(Number(surface)-Number(wall)))
      assert.equal(a[0]===a[1],q.setup==='alternate')
      if(q.setup==='primary'){
        const expected=a[0]>a[1]?'A':'B'
        assert.equal(q.errors[1].clue.includes('larger temperature gap'),named(q,1).includes('Plate '+expected))
      }
    }
  }
  assert.equal(winners.size,6)
  for(const [family,answers] of winners)assert.ok(answers.size>=2,family)
})

test('a frequency record determines the direction of mass change without a cue in the question',async()=>{
  const directions=new Set<string>()
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const q=await getItem('07-03','exam',seed,form)
    assert.doesNotMatch(q.stem,/heavier|lighter/)
    const earlier=scenarioId({...q,stem:q.stem.replace('A replacement tool','A heavier tool')})
    assert.equal(scenarioId(q)===earlier,seed%10<6)
    const factor=parseFloat(text(q))
    directions.add(factor>1?'heavier':'lighter')
    const inertia=await getItem('07-02','exam',seed,form)
    assert.ok(inertia.figure?.kind==='table')
    for(const [,torque,alpha]of inertia.figure.rows){
      assert.equal(Math.sign(Number(torque)),Math.sign(Number(alpha)))
      directions.add(Number(torque)>0?'positive':'negative')
    }
  }
  assert.deepEqual([...directions].sort(),['heavier','lighter','negative','positive'])
})

test('the same reported efficiency can be consistent or impossible as reservoir temperatures change',async()=>{
  const verdicts=new Set<string>(),margins=new Set<number>()
  for(const form of forms)for(let seed=0;seed<20;seed++){
    const item=await getItem('09-04','exam',seed,form)
    assert.ok(item.figure?.kind==='table')
    const {headers,rows}=item.figure
    const [hot,cold,qh,qc,work]=rows.length===1?
      [numbers(headers[0])[0],numbers(headers[2])[0],parseFloat(rows[0][0]),parseFloat(rows[0][2]),parseFloat(rows[0][1])]:
      rows.map(row=>parseFloat(row[1]))
    assert.equal(qh,work+qc)
    // Set the two signed reservoir entropy changes to equal magnitudes.
    // This gives the minimum rejection, regardless of machine details.
    const minimumRejected=qh/hot*cold
    close(qh/hot,minimumRejected/cold)
    const margin=qc-minimumRejected
    const admissible=margin>0
    const ratio=work/qh
    verdicts.add(ratio+(admissible?' below':' above'))
    if(seed%10<6)continue
    margins.add(Math.round(margin))
    assert.equal(text(item).includes('below the reversible limit'),admissible)
    close(numbers(text(item))[0],Math.abs(margin))
    assert.match(item.solution,/reversible ceiling/)
    if(admissible)assert.match(item.solution,/consistent with an irreversible cycle.*cannot establish/)
    else assert.match(item.solution,/reduce total reservoir entropy.*No cyclic engine/)
  }
  assert.deepEqual(verdicts,new Set(['0.4 below','0.4 above','0.6 below','0.6 above']))
  assert.deepEqual(margins,new Set([-60,-40,50,90]))
})
