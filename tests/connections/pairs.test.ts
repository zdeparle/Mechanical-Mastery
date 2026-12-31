import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {courses,findCourse} from '../../src/degree/catalog'
import {weeks} from '../../src/degree/editions'
import {findStudy} from '../../src/degree/discovery'
import {pairedProblems} from '../../src/degree/connections/pairs'
import {casePath,caseRecord,connectionProgress,questionKey,publishedPair,versionPath} from '../../src/degree/connections/record'
import {evaluate,fresh} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import {firstKey} from '../../src/degree/first'
import {fixedPractice} from '../../src/degree/first-validation'
import {courseRecord} from '../../src/degree/record/track'
import {description,nextStep,groupFor} from '../../src/degree/record/plan'
import {handInRecord,newer,parseArchive,transferable,type Entry} from '../../src/core/records'
import {proofs as mechanical,type PathProof} from './mechanical'
import {proofs as instruments} from './instruments'
import {proofs as systems} from './systems'

const checks:Record<string,PathProof>={...mechanical,...instruments,...systems}
const cylinder=pairedProblems.find(p=>p.from==='calc2'&&p.to==='thermo')!
const timestamp=Date.UTC(2027,2,9,10)
function book(){
  const data=new Map<string,Entry>()
  return {
    entry<T>(key:string){return data.get(key) as Entry<T>|undefined},
    get<T>(key:string){return data.get(key)?.value as T|undefined},
    put(key:string,value:unknown){
      const entry={key,value,at:timestamp+data.size,rev:String(data.size+1)}
      assert(transferable(entry),key)
      data.set(key,entry)
    }
  }
}

test('every prerequisite connects two real lessons and has one searchable, independently checked pair',async()=>{
  const paths=courses.flatMap(c=>c.prerequisites.map(id=>id+'/'+c.id)).sort()
  assert.equal(paths.length,68)
  assert.equal(paths.length,Object.keys(mechanical).length+Object.keys(instruments).length+Object.keys(systems).length)
  assert.deepEqual(Object.keys(checks).sort(),paths)
  assert.deepEqual(pairedProblems.map(p=>p.from+'/'+p.to).sort(),paths)
  assert.equal(new Set(pairedProblems.map(p=>p.edition)).size,paths.length)
  for(const r of pairedProblems){
    const p=await r.read()
    const id=p.from+'/'+p.to
    const record={...p}
    delete record.drawings
    assert.equal(r.edition,createHash('sha256').update(JSON.stringify(record)).digest('hex').slice(0,12),id)
    assert.equal(p.title,r.title)
    assert.equal(findStudy(p.title)[0]?.href,casePath(r),p.title)
    assert(weeks.some(w=>w.course===r.from&&w.id===r.before),id)
    assert(weeks.some(w=>w.course===r.to&&w.id===r.after),id)
    assert.equal(publishedPair(r,null),r)
    assert.equal(publishedPair(r,r.edition),r)
    assert.equal(publishedPair(r,''),undefined)
    assert.equal(publishedPair(r,'does-not-exist'),undefined)
    assert.equal(versionPath(r,r),casePath(r))
    assert(p.setup&&p.compare.endsWith('?')&&p.reason,id)
  }
})
for(const r of pairedProblems){
  const id=r.from+'/'+r.to
  test(id+' · work through both problems and the likely mistakes',async()=>{
    const p=await r.read()
    const answers=checks[id]()
    const same=(a:number,b:number)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&
      Math.abs(a-b)<=1e-8*Math.max(1e-6,Math.abs(a),Math.abs(b)),id+' · '+a+' vs '+b)
    for(const [i,q] of [p.recall,p.apply].entries()){
      const proof=answers[i]
      assert.equal(evaluate(q,'').state,'invalid')
      if(q.kind==='number'){
        assert('value' in proof)
        same(q.value,proof.value)
        for(const entry of [String(q.value),(q.value+' '+q.unit).trim()]){
          assert.equal(syntax(q,entry),'',entry)
          assert.equal(evaluate(q,entry).state,'correct',entry)
        }
        if(!q.discrete&&q.context!=='length limit'&&q.abs>0)
          assert.equal(evaluate(q,String(proof.value)).state,'correct')
        assert.equal(q.slips?.length,proof.slips.length)
        for(const [j,slip] of q.slips!.entries()){
          same(slip.value,proof.slips[j])
          assert.deepEqual(evaluate(q,String(slip.value)),{state:'miss',note:slip.feedback})
        }
      }else{
        assert('correct' in proof)
        assert.equal(proof.correct,q.correct)
        assert.equal(q.options.length,4)
        q.options.forEach((option,n)=>assert.deepEqual(evaluate(q,String(n)),{
          state:n===proof.correct?'correct':'miss',note:option.feedback
        }))
        assert.equal(evaluate(q,'4').state,'invalid')
      }
    }
  })
}
test('a backup can carry a correction and the original check separately for every pair',()=>{
  const entries:Entry[]=[]
  for(const r of pairedProblems){
    for(const n of [1,2] as const){
      const key=questionKey(r,n),receipt=firstKey(key)
      assert(!fixedPractice(key)&&fixedPractice(receipt)&&!handInRecord(key)&&handInRecord(receipt))
      const first={key:receipt,value:{first:'miss',submitted:'15'},rev:'initial',at:timestamp}
      const updated={key,value:{...fresh,entry:'11',submitted:'12',tries:2,first:'miss'},rev:'latest',at:timestamp}
      entries.push(first,updated)
      assert(transferable(first)&&transferable(updated))
      assert(!transferable({...first,value:null}))
      assert(!transferable({...first,value:{...first.value,entry:'draft'}}))
      assert(!transferable({...first,key:receipt.replace(/q[12]-/,'q3-')}))
      assert(!newer({...first,rev:'other',at:timestamp+1},first))
      assert(newer({...updated,rev:'next',at:timestamp+1},updated))
    }
  }
  assert.equal(new Set(entries.map(e=>e.key)).size,272)
  assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries,exported:timestamp})),entries)
})
test('a new edition never regrades earlier work, even when the older attempt is the most recent',()=>{
  const db=book(),current={...cylinder,edition:'0123456789ab',previous:[cylinder]}
  assert.equal(publishedPair(current,cylinder.edition),cylinder)
  const old=versionPath(current,cylinder)
  assert.equal(old,casePath(cylinder)+'?edition='+cylinder.edition)
  assert.equal(connectionProgress(db,current).older.length,0)
  db.put(firstKey(questionKey(cylinder,2)),{first:'met',submitted:'47.202 J'})
  const progress=connectionProgress(db,current)
  assert.equal(progress.checked,0)
  assert.equal(progress.first,0)
  assert.equal(progress.older.length,1)
  assert.equal(progress.older[0].checked,1)
  assert.equal(progress.older[0].first,1)
  assert.equal(progress.position,old+'#problem-2')
})
test('a correction, help and a private draft count once and appear under the receiving week',()=>{
  const db=book(),full=()=>courseRecord(db,findCourse('thermo')!,{active:[],finished:[]},20000)
  const a=questionKey(cylinder,1),b=questionKey(cylinder,2)
  assert.equal(caseRecord(db,cylinder).at,-1)
  db.put(firstKey(a),{first:'miss',submitted:'99.6 N'})
  db.put(a,{...fresh,entry:'92.4 N',submitted:'92.4 N',first:'met',tries:2})
  db.put(b,{...fresh,entry:'private draft',help:true})
  const record=full(),row=record.rows[Number(cylinder.after)-1],state=caseRecord(db,cylinder)
  assert.equal(state.first,0)
  assert.equal(state.checked,1)
  assert.equal(state.items[0].first,'miss')
  assert.equal(state.items[1].guided,true)
  assert(state.editing&&row.active&&row.revisit)
  for(const filter of ['linked','edit','first'] as const)assert(groupFor(row,filter))
  assert.equal(record.set.tried+record.lab.tried+record.checked,0)
  assert.equal(nextStep(record).path,casePath(cylinder)+'#problem-2')
  const report=description(record)
  assert(report.includes(cylinder.title)&&report.includes(casePath(cylinder)))
  assert(!/private draft|99\.6 N|92\.4 N/.test(report))
  db.put(b,{...fresh,entry:'47.202',submitted:'47.202',first:'guided',tries:1,help:true})
  assert(!caseRecord(db,cylinder).editing)
  assert.equal(caseRecord(db,cylinder).checked,2)
  assert.equal(caseRecord(db,cylinder).first,0)
  assert(!courseRecord(db,findCourse('calc2')!,{active:[],finished:[]},20000).rows.some(r=>r.active))
})

test('money, exact drawing limits and clock settings retain their meaning across unit changes',async()=>{
  for(const [from,to,question,correct,misses,invalid] of [
    ['manufacture','practice','apply',['2000','$2000','USD 2000','200000 cents'],['2000.01 USD'],['200000%','2000 USD/yr']],
    ['mechatronics','robotics','recall',['355 ms','0.355 s','355000 μs'],['355.000000000000000001 ms','356 ms'],['355 Hz']],
    ['graphics','manufacture','apply',['34 µm','0.034 mm','34000 nm'],['34.01 μm','34000.00000000000001 nm'],['34 με']],
    ['capstone1','capstone2','recall',['10.030 mm','0.01003 m'],['10.0305 mm','10.0300000000000001 mm'],['10.03 s']],
    ['practice','capstone2','recall',['6 h','21600 s','360 min'],['6.004 h','21601 s'],['6 m']],
    ['statistics','practice','apply',['1.5 min','90 s','90000 ms'],['1.504 min','89.99 s'],['90 %']]
  ] as const){
    const row=pairedProblems.find(r=>r.from===from&&r.to===to)!
    const q=(await row.read())[question]
    for(const [samples,state] of [[correct,'correct'],[misses,'miss'],[invalid,'invalid']] as const){
      for(const value of samples)assert.equal(evaluate(q,value).state,state,from+' to '+to+' · '+value)
    }
  }
})
