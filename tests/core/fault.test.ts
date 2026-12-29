import {test} from 'node:test'
import assert from 'node:assert/strict'
import {skills} from '../../src/course/catalog'
import {cases} from '../../src/course/faults'
import {displaySetting,faultWeek,investigation,sample,weekly} from '../../src/core/fault'
import {evidenceFor} from '../../src/core/study'
import {loadRig} from '../../src/rigs'
import {validPayload} from '../../src/core/payload'
import {parseArchive} from '../../src/core/records'

// Cases with a real inverse-problem ambiguity. The rest must be identifiable
// from two rounded readings. There should be no hidden rank tie at a decimal.
const ties:Record<string,[number,number,string]>={
  '01-01':[0,1,'seconds'], '02-01':[0,2,'duration'], '04-02':[0,2,'span'],
  '07-02':[0,1,'mass'], '08-03':[0,1,'preload'], '11-01':[1,2,'sink'],
  '11-03':[0,1,'area'], '12-01':[1,2,'slotTol'], '12-02':[0,1,'bias']
}
test('all 48 recorder logs and 144 possible changed settings have exactly the intended diagnoses',async()=>{
  assert.deepEqual(Object.keys(cases).sort(),skills.map(s=>s.id).sort())
  assert.equal(new Set(Object.values(cases).map(s=>s[0])).size,48)
  for(const {id} of skills){
    const r=await loadRig(id),tie=ties[id]
    for(let issue=0;issue<3;issue++){
      const c=investigation(r,issue)
      const msg=id+' '+issue
      const expected=tie&&(issue===tie[0]||issue===tie[1])?tie.slice(0,2):[issue]
      assert.deepEqual(c.possible.map(p=>p.i),expected,msg)
      assert.equal(new Set(c.options.map(p=>p.name)).size,3,msg)
      assert.equal(new Set(c.reference.map(m=>m.key)).size,2,msg)
      const {target:t}=c
      assert.equal(Object.keys(r.defaults).filter(k=>t.values[k]!==r.defaults[k]).length,1,msg)
      assert.notDeepEqual(t.output.map(m=>m.text),c.reference.map(m=>m.text),msg)
      assert(t.output.every(m=>m.label&&Number.isFinite(m.value)),msg)
      for(const p of c.possible)for(const [i,m] of p.output.entries()){
        const y=t.output[i].value
        assert(Math.abs(m.value-y)<1e-9*Math.max(1,Math.abs(y)),msg)
      }
      if(expected.length===2){
        assert(c.separates(tie[2]),msg)
        assert(r.controls.some(x=>!c.separates(x.key)),msg)
        const edited=new Set(c.possible.map(p=>p.c.key))
        for(const control of r.controls){
          assert.equal(c.separates(control.key),edited.has(control.key),msg+' '+control.key)
        }
        assert.equal(c.separates('missing'),false,msg)
      }
      for(let mask=0;mask<8;mask++){
        const picked=[0,1,2].filter(i=>mask&(1<<i))
        const correct=picked.length===expected.length&&picked.every(i=>expected.includes(i))
        assert.equal(c.checked(picked)==='',correct,msg+' mask '+mask)
      }
    }
  }
})

test('independent arithmetic resolves the mirrored rail, the tied drive and the heat path',async()=>{
  const camera=investigation(await loadRig('06-03'),0)
  const [a,b,c]=camera.options
  // Point displacement at the load x is P x² (L − x)² / (3 E I L).
  const I=.04*.01**3/12
  const drop=100*.25**2*.75**2/(3*200e9*I)*1000
  assert(Math.abs(a.output[0].value-drop)<1e-9)
  assert(Math.abs(a.output[0].value-b.output[0].value)<1e-10)
  assert.deepEqual([a,b,c].map(p=>p.output[1].value),[75,25,50])
  assert(Math.abs(c.output[0].value-3.125/16)<1e-10)
  const pulley=investigation(await loadRig('07-02'),1)
  for(const p of pulley.possible){
    const inertia=p.values.rotor*1e-6+p.values.mass*.01**2
    assert(Math.abs(p.output[0].value-inertia*1e6)<1e-10)
    assert(Math.abs(p.output[1].value-.06*.01/inertia)<1e-10)
  }
  const pad=investigation(await loadRig('11-01'),1)
  for(const p of pad.possible){
    assert.equal(p.output[0].value,p.values.sink+20*(.5+p.values.thickness*.001/(.8*.01)))
    assert.equal(p.output[1].value,20*.5)
  }
})

test('the local week starts on Monday and a case always comes from demonstrated skills',()=>{
  const day=(d:number,h:number)=>new Date(2026,11,d,h).getTime()
  const current=faultWeek(day(28,0))
  assert.equal(faultWeek(day(27,23)),current-1)
  assert.equal(faultWeek(day(34,23)),current)
  assert.equal(faultWeek(day(35,0)),current+1)
  const book=evidenceFor([])
  book['05-01'].state='In progress'
  assert.equal(weekly(book,current),null)
  book['02-04'].independent=0
  assert.equal(weekly(book,current)?.skill,'02-04')
  assert.equal(new Set([0,1,2].map(i=>weekly(book,current+i)?.issue)).size,3)
  book['09-01'].independent=1
  assert.deepEqual(new Set([0,1].map(i=>weekly(book,current+i)?.skill)),new Set(['02-04','09-01']))
})

test('field notes and a partially tested hypothesis are restorable without importing bad choices',()=>{
  const key='fault:s01-01'
  const value={...sample('01-01'),selected:[0,1],tried:[2],recorded:true}
  assert(validPayload(key,value))
  const archive={app:'mechanical-mastery',schema:2,entries:[{at:123,rev:'a',key,value}]}
  assert.deepEqual(parseArchive(JSON.stringify(archive))[0].value,value)
  for(const diff of [{skill:'01-02'},{issue:3},{selected:[1,1]},{tried:[-1]},{final:4},{version:2},{complete:true}]){
    assert.equal(validPayload(key,{...value,...diff}),false)
  }
})

test('an extra measurement must separate the predictions at the precision on the setup card',async()=>{
  const r=await loadRig('07-02')
  // Synthetic pair with equal total inertia. At 10 mm radius a billionth
  // of a kilogram adds a ten-millionth of a kg·mm² at the shaft.
  const c=investigation({...r,defaults:{...r.defaults,mass:.3-1e-9,rotor:30-1e-7}},0)
  assert.deepEqual(c.possible.map(p=>p.i),[0,1])
  const [mass,rotor]=c.possible
  assert.notEqual(mass.values.mass,rotor.values.mass)
  assert.equal(displaySetting(mass.c,mass.values),displaySetting(mass.c,rotor.values))
  assert.equal(c.separates('mass'),false)
  assert.equal(c.separates('rotor'),true)
})
