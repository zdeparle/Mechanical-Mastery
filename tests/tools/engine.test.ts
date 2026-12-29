import {test} from 'node:test'
import assert from 'node:assert/strict'
import {checkTools} from '../../scripts/audit-tools'
import {unitChoices,convertQuantity} from '../../src/bank/units'
import {parseArchive,transferable} from '../../src/core/records'
import {allTools,converterPath,onlyMatches,openTool,toolPath,converterInfo} from '../../src/tools/catalog'
import {matchingTools} from '../../src/tools/find'
import {validToolDraft} from '../../src/tools/schema'
import {evaluate,editField,readout,starting,matchesExample,writtenUnit} from '../../src/tools/engine'
import {safeRoute} from '../../src/core/route'
import {quantities} from '../../src/tools/conversion/catalog'

const tools=await allTools()
const simple=tools.find(t=>t.id==='beam')!.cases[0]
test('general tools audit defaults, worked settings, conversions, typesetting and original bookmarks',async()=>{
  const inventory=await checkTools()
  assert.equal(inventory.tools,9)
  assert.equal(inventory.calculations,23)
  assert(inventory.examples>=69)
  assert(inventory.conversions>=44)
  assert(!await openTool('__proto__'))
  assert(!await openTool('converter'))
  for(const t of tools){
    assert.equal(await openTool(t.id),t)
    for(const c of t.cases)assert(safeRoute(toolPath(t.id,c.id)))
  }
})

test('converter links preserve units including spaced products, powers and parentheses',()=>{
  for(const unit of quantities.flatMap(q=>q.units)){
    const route=converterPath(unit)
    assert(safeRoute(route),route)
    if(unit)assert.equal(new URL(route,'https://example.org').searchParams.get('unit'),unit)
  }
  assert.equal(converterPath(''),'/tools/converter')
})
test('task, setup and subject searches reveal relevant calculations',()=>{
  for(const [term,id] of [['point deflection','beam'],['gas volume','gas'],['adiabatic','process'],['thermal','heat'],['strain','stress'],['rpm','torsion'],['gravity','projectile-calc'],['pipe friction','pipe'],['transient cooling','heat'],['length conversion','converter']]){
    assert(matchingTools(term).some(t=>t.id===id),term)
    assert(onlyMatches([converterInfo,...tools],term).some(t=>t.id===id),term)
  }
})
test('changing display units preserves every original input and computed result, across all examples',()=>{
  let choices=0
  for(const t of tools)for(const c of t.cases)for(const n of [null,...c.examples.keys()]){
    const d=starting(c,n)
    const before=evaluate(c,d)
    for(const f of c.inputs)for(const u of unitChoices(f.unit)){
      d.display['i.'+f.key]=u
      const field=editField(f,d)
      assert.equal(field.error,undefined,t.id+': '+u)
      assert.equal(field.unit,u)
      assert.equal(field.value,before.values[f.key])
      const expected=convertQuantity(before.values[f.key],f.unit,u)
      const shown=Number(field.text.replace('−','-'))
      assert(Math.abs(shown-expected)<=6e-12*Math.max(1,Math.abs(expected)))
      const after=evaluate(c,d)
      assert.deepEqual(after.result,before.result)
      choices++
    }
  }
  assert(choices>1500)
})
test('a camera comparison uses the original readings in the newly selected unit, including stress',()=>{
  const d=starting(simple,2)
  const first=evaluate(simple,d)
  d.baseline=first.values
  d.values.width={text:'10',unit:'mm'}
  d.values.depth={text:'4 cm',unit:'in'}
  d.display['o.movement']='μm'
  const after=evaluate(simple,d)
  const movement=readout(after.result!.readings[0],d,after.prior)
  assert.equal(movement.now,'195.3125')
  assert.equal(movement.before,'3125')
  assert.equal(movement.change,'−2929.6875 μm')
  assert.equal(matchesExample(simple,d,after),false)
  const stress=readout(after.result!.readings.find(r=>r.key==='stress')!,d,after.prior)
  assert.deepEqual([stress.now,stress.before],['9.375','37.5'])
  assert.equal(after.values.depth,40)
  assert.equal(first.values.depth,10)
  assert.equal(stress.change,'−28.125 MPa')
  d.values.width.text='4 cm'
  d.values.depth.text='10 mm'
  assert(matchesExample(simple,d,evaluate(simple,d)))
})
test('a unit mistake, unfinished entry or out-of-domain result cannot leave a stale answer on screen',()=>{
  const d=starting(simple)
  d.baseline=evaluate(simple,d).values
  for(const text of ['','−','2e','1 kg','1e999','3,000','0x20','9e-400','12*2','Infinity','1/4 in']){
    d.values.depth.text=text
    const s=evaluate(simple,d)
    assert.equal(s.bad[0].key,'depth',text)
    assert.equal(s.result,undefined)
    assert(s.prior)
  }
  d.values.depth.text='17 mm'
  d.values.position.text='5 m'
  const bad=evaluate(simple,d)
  assert.match(bad.error!,/position/i)
  assert.equal(bad.result,undefined)
  d.values.position.text='0'
  const good=evaluate(simple,d)
  assert.equal(good.result!.readings[0].value,0)
  assert.equal(good.result!.readings[1].value,null)
  assert(good.result!.readings[1].note)
})
test('a saved comparison is data only, and a damaged reference leaves valid inputs usable',()=>{
  const d=starting(simple)
  const old=evaluate(simple,d)
  d.baseline=old.values
  d.values.depth.text='1.7e'
  d.display['o.movement']='in'
  const key='tool:beam:simple-point'
  const entry={key,at:1,rev:'r1',value:d}
  assert(transferable(entry))
  const entries=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[entry]}))
  assert.deepEqual(entries,[entry])
  assert(validToolDraft(key,entries[0].value))
  const draft=entries[0].value
  assert(evaluate(simple,draft).prior)
  draft.values.depth.text='120'
  draft.baseline={bad:4}
  assert(!evaluate(simple,draft).prior)
  assert(evaluate(simple,draft).result)
  for(const impossible of [
    {...d,values:{}},{...d,baseline:{extra:2}},{...d,display:{'o.unknown':'MPa'}},
    {...d,example:simple.examples.length},{...d,values:{...d.values,unknown:{unit:'m',text:'1'}}},
    {...d,version:2},{...d,example:-1},{...d,values:{x:{text:'a'.repeat(101),unit:'m'}}},
    {...d,baseline:{x:'3'}},{...d,display:{x:'m'}},{...d,result:{label:'stale'}},
  ])assert(!transferable({...entry,value:impossible}))
  for(const bad of ['tool:undefined:power','tool:converter:area','tool:beam','tool:pipe:custom:another','tool:beam:constructor:other'])
    assert(!validToolDraft(bad,d))
})

test('changes respect absolute temperature, intervals, dimensionless values, unavailable data and limits',()=>{
  const d=starting(simple)
  const change=(value:number|null,before:number|null,unit:string,selected:string)=>{
    d.display['o.test']=selected
    const r={key:'test',label:'Test',unit,value}
    return readout(r,d,{interpretation:'Comparison',readings:[{...r,value:before}]})
  }
  const warm=change(21,20,'°C','°F')
  assert.deepEqual([warm.before,warm.now,warm.change],['68','69.8','+1.8 Δ°F'])
  assert.equal(change(300,270,'K','°R').change,'+54 Δ°R')
  assert.equal(change(1,2,'ΔK','Δ°F').change,'−1.8 Δ°F')
  assert.equal(change(0.12,0.08,'','%').change,'+4 percentage points')
  assert.equal(change(0,0,'m','mm').change,'No change')
  assert.equal(change(null,4,'m','mm').change,undefined)
  assert.equal(change(4,null,'m','mm').change,undefined)
  assert.equal(change(1e308,-1e308,'m','m').change,'Change outside display range')
  assert.equal(change(1e308,1,'m','mm').unit,'m')
  const small=change(2000000001,2000000000,'mm','m')
  assert.equal(small.now,small.before)
  assert.equal(small.change,'+0.001 m')
})

test('a draft belongs only to its named setup and all fields must be present',()=>{
  for(const t of tools)for(const c of t.cases){
    const d=starting(c)
    const key='tool:'+t.id+':'+c.id
    assert(validToolDraft(key,d))
    assert.equal(validToolDraft('tool:'+t.id+':nonexistent',d),false)
    assert.equal(validToolDraft('tool:constructor:'+c.id,d),false)
    assert(!validToolDraft(key,{...d,example:c.examples.length}))
    for(const f of c.inputs){
      const values={...d.values}
      delete values[f.key]
      assert(!validToolDraft(key,{...d,values}))
    }
  }
})

test('recognized suffixes update the active menu while preserving bare and incomplete entries',()=>{
  const depth=simple.inputs.find(f=>f.key==='depth')!
  assert.equal(writtenUnit(depth,'25 cm','mm'),'cm')
  assert.equal(writtenUnit(depth,'1 in','cm'),'in')
  assert.equal(writtenUnit(depth,'6 kg','mm'),'mm')
  assert.equal(writtenUnit(depth,'1.0e','mm'),'mm')
  assert.equal(writtenUnit(depth,'+1.0e4','cm'),'cm')
  for(const t of tools)for(const c of t.cases)for(const field of c.inputs)for(const unit of unitChoices(field.unit)){
    if(!unit)continue
    assert.equal(writtenUnit(field,'2 '+unit,field.unit),unit,t.id+' / '+field.key+' '+unit)
  }
})
