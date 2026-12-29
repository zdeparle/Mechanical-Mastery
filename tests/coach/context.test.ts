import {test} from 'node:test'
import assert from 'node:assert/strict'
import {getItem,grade,setupId,type Slot,variationWindow} from '../../src/bank'
import {guideFor,probeFor,emptyProbe,trialReading} from '../../src/course/coach'
import {currentComparison,previousComparisons,reviseComparison,type CoachRecord} from '../../src/course/coach/history'
import {transferable} from '../../src/core/records'
import {loadRig} from '../../src/rigs'

const changes=[
  ['03-03-exam:alternate','sign','rate','duration','signed-power'],
  ['03-03-exam:primary','integration','work-power','equal-energy'],
  ['05-03-diagnostic:primary','model-scope','inversion','stiffness-unit'],
  ['07-02-exam:primary','inversion','net-force','spinup'],
  ['07-02-diagnostic:primary','inversion','radius-cost'],
  ['10-01-exam:primary','slope','boundary','depth-slope'],
  ['01-02-exam:alternate','component','ranking','pin-offset'],
  ['09-04-exam:primary','entropy','reservoir-check'],
  ['11-04-diagnostic:primary','steady','boundary','approach'],
  ['07-03-exam:primary','inversion','root','mode-mass'],
  ['06-01-exam:primary','sign','zero-shear'],
  ['11-03-exam:primary','temperature-power','net-emission'],
  ['05-01-diagnostic:primary','length','mark-length'],
  ['09-02-diagnostic:primary','reference','fraction-remaining'],
  ['10-02-diagnostic:primary','area-scale','area-ratio'],
  ['07-04-diagnostic:primary','initial-condition','frequency-decay','forcing','crest-ratio'],
  ['10-03-test1:prose','loss','sign','balance'],
  ['10-03-test1:data','loss','sign','balance'],
  ['11-01-test1:prose','reference','sign','series-temperature'],
  ['11-01-test1:data','reference','sign','series-temperature'],
  ['11-01-test2:prose','sign','budget'],
  ['11-01-test2:data','sign','budget'],
  ['08-01-test2:prose','constraint','gear-window'],
  ['08-01-test2:data','constraint','gear-window'],
  ['01-04-exam:alternate','rate','model-scope','origin','trigger-delay'],
  ['01-04-exam:primary','origin','sign','acceleration','speed-steps'],
  ['02-02-exam:alternate','interval','origin','dimension','centered-slope'],
  ['08-04-exam:alternate','amplitude','range'],
]
test('a placement, chapter or cumulative miss revisits the decision made on that apparatus',async t=>{
  let tested=0
  for(const [key,...columns] of changes){
    const topic=columns.pop()!
    const wanted=new Set(columns)
    const skill=key.slice(0,5),slot=key.split(':')[0].slice(6) as Slot
    for(const form of ['A','B'] as const)for(let n=0;n<variationWindow;n++){
      const item=await getItem(skill,slot,n,form)
      if(setupId(item)!==key)continue
      for(const mistake of item.errors){
        const g=grade(item,mistake.answer)
        if(!g.pattern||!columns.includes(g.pattern))continue
        const probe=await probeFor({item,grade:g})
        assert.equal(probe?.topic,topic,key+'/'+g.pattern)
        wanted.delete(g.pattern)
        tested++
      }
    }
    assert.equal(wanted.size,0,key+' did not check '+[...wanted].join(', '))
  }
  t.diagnostic(changes.length+' contexts, '+tested+' graded responses')
})

test('a changed recommendation keeps the original cue separate from the next answer and ignores a stale cross-tab choice',async()=>{
  const probes=(await guideFor('07-03'))!.probes
  const old=probes.find(v=>v.topic==='frequency-period')!
  const fresh=probes.find(v=>v.topic==='mode-mass')!
  const other=probes.find(v=>v.topic==='mass')!
  const earlier:CoachRecord={probe:old.id,choice:'b',checked:true}
  const blank=currentComparison(fresh,earlier)
  assert.deepEqual(blank,emptyProbe(fresh))
  const pick={...blank,choice:'a' as const}
  const entry=reviseComparison(fresh,earlier,blank,pick)
  assert.deepEqual(currentComparison(old,entry),earlier)
  const submitted=reviseComparison(fresh,entry,pick,{...pick,checked:true})
  assert.equal(reviseComparison(fresh,submitted,pick,{...pick,choice:'b'}),submitted)
  assert.deepEqual(previousComparisons(fresh,submitted),[earlier])
  const result=reviseComparison(other,submitted,emptyProbe(other),{...emptyProbe(other),choice:'?'})
  assert.deepEqual(currentComparison(fresh,result),{...pick,checked:true})
  assert.deepEqual(previousComparisons(other,result),[{...pick,checked:true},earlier])
  const valid=(value:unknown)=>transferable({key:'coach:07-03:prior-lesson',at:1,rev:'r',value})
  assert(valid(earlier)&&valid(entry)&&valid(result))
  const again=reviseComparison(old,result,earlier,emptyProbe(old))
  assert(valid(again))
  assert.deepEqual(currentComparison(old,again),emptyProbe(old))
  assert.deepEqual(currentComparison(fresh,again),{...pick,checked:true})
  for(const record of [[earlier],[pick,pick],[{...pick,choice:''}],[{...pick,probe:'02-02-other'}],[submitted]]){
    assert(!valid({...earlier,priorComparisons:record}))
  }
})

test('the seven new comparisons reproduce signed slopes, force per area, gas and flow fractions, mass and heat balances',async()=>{
  async function reading(id:string,topic:string){
    const p=(await guideFor(id))!.probes.find(p=>p.topic===topic)!
    const r=await loadRig(id)
    return trialReading(r,p).reading.value
  }
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),a+' vs '+b)
  const oldF=72,newF=60
  near((oldF/newF)**2,.36/.25)
  near(await reading('07-03','mode-mass'),Math.sqrt(80000/.25)/(2*Math.PI)*newF/oldF)
  // The simply supported span has shear +60 N, then −40 N. Both
  // approaches to the wheel give 24 N·m and a local maximum there.
  near(await reading('06-01','zero-shear'),100*.6*.4)
  const integrated=(x:number)=>-7*x+6*x*x
  const crossing=7/12
  assert(integrated(crossing)<integrated(crossing-.1)&&integrated(crossing)<integrated(crossing+.1))
  near(await reading('05-01','mark-length'),6000/50)
  near(await reading('09-02','fraction-remaining'),300*340/400)
  near(await reading('10-02','area-ratio'),6e-3/60/(Math.PI*.0045**2)/4)
  near(await reading('09-04','reservoir-check'),180/300-480/800)
  near((480-180)/480,1-300/800)
  const exchange=(s:number,w:number)=>.8*.020*5.670374419e-8*(s-w)*(s+w)*(s*s+w*w)
  const a=exchange(400.15,390.15),b=exchange(350.15,325.15)
  assert(a<b&&a>2.23&&b<3.50)
  near(await reading('11-03','net-emission'),b)
})
