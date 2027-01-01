import test from 'node:test'
import assert from 'node:assert/strict'
import {answerText,getItem,grade,scenarioId,setupId,type Answer,type Item} from '../../src/bank'
import {sameResponse} from '../../src/core/exposure'
import {conditions} from './conditions'

function* permutations(xs:string[]):Generator<string[]>{
  if(!xs.length)yield []
  for(const id of xs)for(const tail of permutations(xs.filter(x=>x!==id)))yield [id,...tail]
}
function* responses(q:Item):Generator<Answer> {
  assert.ok('choices'in q)
  const ids=q.choices.map(c=>c.id)
  if(q.kind==='single')yield* ids
  else if(q.kind==='multi'){
    for(let mask=0;mask<2**ids.length;mask++)yield ids.filter((_,i)=>mask&(1<<i))
  }else{
    assert.ok(q.kind==='match'||q.kind==='order')
    yield* permutations(ids)
  }
}

test('each new condition changes the answer while preserving the setup, demand and available mistakes',async t=>{
  const unique=new Map<string,Item>()
  let delivered=0,possible=0
  for await(const {older,added} of conditions()){
    for(const q of added){
      const id=setupId(q)
      const key=scenarioId(q)
      assert.ok(!['diagnostic','test1','test2','exam'].includes(q.slot))
      assert.equal(grade(q,q.key).score,1)
      for(const old of older){
        assert.equal(setupId(old),id)
        assert.equal(old.version,q.version)
        assert.equal(old.kind,q.kind)
        assert.equal(old.application,q.application)
        assert.equal(old.purpose,q.purpose)
        assert.equal(old.difficulty,q.difficulty)
        assert.equal(old.seconds,q.seconds)
        assert.deepEqual(q.errors.map(e=>e.pattern),old.errors.map(e=>e.pattern),id)
        assert.notEqual(scenarioId(old),key,id)
        assert.ok(!sameResponse(old,q),id)
        if('choices'in q&&'choices'in old){
          assert.equal(q.choices.length,old.choices.length)
          if(Array.isArray(q.key))assert.equal(q.key.length,old.key.length)
        }else{
          assert.equal(grade(q,old.key).correct,false,id)
          assert.equal(grade(old,q.key).correct,false,id)
        }
      }
      for(const alternative of added)if(key!==scenarioId(alternative))assert.ok(!sameResponse(q,alternative))
      if(!unique.has(key)&&'choices'in q){
        let solved=0
        for(const response of responses(q)){
          const result=grade(q,response)
          if(result.correct)solved++
          assert.ok(result.score>=0&&result.score<=1)
          possible++
        }
        assert.equal(solved,1,id)
      }
      unique.set(key,q)
      delivered++
    }
  }
  assert.equal(unique.size,136)
  const kinds=[...unique.values()].map(x=>x.kind)
  const sizes=['single','multi','match','order','number'].map(kind=>kinds.filter(k=>k===kind).length)
  assert.deepEqual(sizes,[78,28,20,6,4])
  assert.equal(delivered,410)
  assert.equal(possible,1324)
  t.diagnostic(delivered+' new deliveries checked on both forms, '+possible+' possible choice and sequence responses')
})

// A second set of calculations uses the measurements visible in the stems.
// A numerical result embedded in a choice is checked in its own displayed
// units. A question about a fraction can instead spell it out in words.
const near=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-8*Math.max(1,Math.abs(y)),x+' ≠ '+y)
const digits=(s:string)=>Array.from(s.replaceAll('−','-').matchAll(/-?\d+(?:\.\d+)?/g),m=>Number(m[0]))
function verifyNumerals(q:Item){
  const labels=answerText(q,q.key)
  const reading=digits(labels)
  const [a,b,c,d,e,f,g]=digits(q.stem)
  const name=q.id+(q.setup==='alternate'?'*':'')
  switch(name){
    case '01-01-debug':near(reading.at(-1)!,3600*(1/10)**2);break
    case '01-02-concept':{
      const [x,y,l]=reading
      near(x*3+y*4,0)
      near(Math.hypot(x,y),l)
      near(l,Math.hypot(3,4))
      assert.ok(3*y-4*x>0)
      break
    }
    case '01-04-concept*':near(reading[0],c-b);break
    case '02-01-concept':near(reading[0],((b-d)-(a-d))/c);break
    case '02-01-concept*':near(reading[0],a*3);break
    case '02-01-debug':near(reading[0],(d/c)*e/((b/a)*f));break
    case '03-02-concept':{
      const heavy=4,light=1
      near(heavy*(-reading[0])+light*a,0)
      break
    }
    case '03-02-concept*':near(reading[0]*(b-a),c-a);break
    case '03-04-mixed':near(reading[0]*b,a);break
    case '04-02-concept*':{
      // Try unit displacement first. Scale its three reactions to 160 N.
      const forces=[1,a,1]
      near(reading[0],forces[1]*b/forces.reduce((x,y)=>x+y))
      break
    }
    case '04-03-concept':near(reading[0]*Math.sin(Math.atan2(c,b)),a);assert.match(labels,/tension/);break
    case '05-01-concept':near(reading[0]/c,b/a);break
    case '05-01-concept*':near(reading[0]*b/a,d/c);break
    case '05-02-concept*':near(2*reading[0],3);break
    case '05-02-mixed':near(reading[0]/(b*1000)+a/100,c/100);break
    case '05-02-mixed*':near((c-a)/a,reading[0]/100);near((d-b)/b,reading[0]/100);break
    case '05-02-transfer':{
      assert.ok(q.figure?.kind==='table')
      const capable=q.figure.rows.filter(([,E,y])=>Number(E)*1e3*a/100<Number(y))
      assert.equal(capable.length,1)
      assert.ok(labels.includes('strip '+capable[0][0]))
      break
    }
    case '05-03-concept':near(reading[0]+reading[1],a);near(reading[0],3*reading[1]);break
    case '05-03-concept*':near(reading[0]+reading[1],a);near(2*reading[0],reading[1]);break
    case '05-03-exit':near(Number(q.key)*a*b/(a+b),c);break
    case '06-01-debug*':near(reading[0],a);near(reading[1],b);assert.match(labels,/drops/);break
    case '06-03-concept*':{
      const oldDepth=30,newDepth=10
      near(reading[0],Math.pow(oldDepth/newDepth,3))
      break
    }
    case '07-01-concept*':near(reading[0]/b,c/a);break
    case '07-01-debug':near(reading[0],Math.pow(a*b,2)/a);assert.match(labels,/toward/);break
    case '07-01-debug*':near(reading[0],Math.abs(a*b));assert.match(labels,/clockwise/);break
    case '07-02-concept':near(a+b+reading[0],0);break
    case '07-04-concept':assert.ok(2*a*a>1);assert.match(labels,/zero frequency/);break
    case '07-04-concept*':near(Math.sqrt((1-b*b)/(1-a*a)),4/3);assert.match(labels,/four thirds/);break
    case '07-04-debug':
      assert.ok(q.kind==='number')
      near(a*Math.exp(-2*q.values[0]),b)
      assert.ok(grade(q,String(Math.log(a/b)/2)).correct)
      break
    case '08-02-concept':near(a*reading[0]/100,b);break
    case '08-02-concept*':near(reading[0],3/2);break
    case '09-02-concept':near(a*reading[0],b);break
    case '09-03-concept':near(reading[0],a);assert.match(labels,/increases/);break
    case '10-01-concept':near(1000*reading[0],a*b);break
    case '10-01-concept*':near(a*reading[0],b);break
    case '10-04-concept':assert.match(labels,/8 L\/min/);near(a+b,8);assert.match(labels,/2 m/);near(c,2);break
    case '10-04-concept*':near(a+b,4);near(c,7);assert.match(labels,/7 L\/min/);assert.match(labels,/4 m/);break
    case '11-01-concept':near(reading[0],a);near((c-reading[1])/b,a);break
    case '11-01-concept*':near((a-reading[0])/reading[0],3);break
    case '11-01-mixed':assert.ok(reading[0]<a/2&&reading[0]<.75*a);break
    case '11-03-debug':near((a**4-b**4)/b**4,reading[0]);break
    case '11-04-concept*':near(Math.log(a/c)/Math.log(b/c),2);assert.match(labels,/twice/);break
    case '11-04-mixed*':assert.deepEqual(reading,[.75,.50,.25].map(p=>b+p*(a-b)));break
    case '12-03-concept*':assert.ok(reading[0]>a);break
    case '12-04-transfer':{
      assert.equal(g,undefined)
      near((b+d)/2,e)
      const y0=a+(e-b)*(c-a)/(d-b)
      const y1=a+(e+f-b)*(c-a)/(d-b)
      near(Number(q.key),y1-y0)
      break
    }
    default:return false
  }
  return true
}

test('the changed readings in the choice text and calculation fields follow from the problem data',async t=>{
  const seen=new Set<string>()
  for await(const {added} of conditions())for(const q of added){
    try{if(verifyNumerals(q))seen.add(scenarioId(q))}
    catch(error){throw Error(setupId(q)+' • '+q.stem+' • '+answerText(q,q.key),{cause:error})}
  }
  t.diagnostic(seen.size+' independent numerical comparisons')
  assert.equal(seen.size,46)
})

test('a 20-seed search still reaches the full set from every starting residue',async t=>{
  const seen=new Set<string>()
  let windows=0
  for await(const {added} of conditions()){
    const sample=added[0]
    if(seen.has(sample.id))continue
    seen.add(sample.id)
    for(const form of ['A','B'] as const){
      const sequence:string[]=[]
      // The two application branches can have periods 10 and 12. Include
      // both in a common 60-seed window and 19 more for wraparound.
      for(let seed=0;seed<79;seed++){
        const q=await getItem(sample.skill,sample.slot,seed,form)
        sequence.push(scenarioId(q))
      }
      const count=new Set(sequence.slice(0,60)).size
      for(let first=0;first<60;first++){
        const window=new Set(sequence.slice(first,first+20))
        assert.equal(window.size,count,sample.id+' '+form+' '+first)
        windows++
      }
    }
  }
  assert.equal(seen.size,77)
  t.diagnostic(windows+' rolling searches across the 77 affected families')
})
