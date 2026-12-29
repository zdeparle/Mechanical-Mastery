import { strict as a } from 'node:assert'
import { test } from 'node:test'
import { getItem, scenarioId, setupId, setupIds, setupLabel, slots } from '../../src/bank'
import { skills } from '../../src/course/catalog'

test('setup index matches every delivered branch and preserves historical snapshots', async t=>{
  const all=new Set<string>()
  const transferLabels=new Set<string>()
  for(const {id} of skills) for(const slot of slots) {
    const expected=setupIds(id,slot)
    const actual=new Set<string>()
    const labels=new Map<string,string>()
    for(let seed=0;seed<20;seed++) for(const form of ['A','B'] as const) {
      const item=await getItem(id,slot,seed,form)
      const key=setupId(item),label=setupLabel(item)
      a.ok(item.setup)
      a.equal(key,item.id+':'+item.setup)
      a.ok(expected.includes(key),key)
      a.ok(label.trim().length>=5)
      a.ok(!labels.has(key)||labels.get(key)===label,key+' changes label')
      labels.set(key,label)
      if(slot==='transfer')transferLabels.add(label)
      const legacy={...item}
      delete legacy.setup
      a.equal(setupId(legacy),key,'legacy '+key)
      a.equal(scenarioId(legacy),scenarioId(item),'metadata cannot renew an exposed scenario')
      a.equal(setupId({...item,version:99}),key,'editorial revisions keep the same setup')
      actual.add(key)
      all.add(key)
    }
    a.deepEqual([...actual].sort(),expected.toSorted(),id+' '+slot)
    if(slot==='transfer') {
      a.equal(actual.size,2)
      a.equal(new Set(labels.values()).size,2)
    }
  }
  a.equal(transferLabels.size,96)
  t.diagnostic(String(all.size)+' setup keys across 480 families')
})

test('the engraver and inspection bridge require different decisions in one transfer family',async()=>{
  const [engraver,bridge,engraverAgain]=await Promise.all([0,1,2].map(seed=>getItem('06-03','transfer',seed)))
  a.equal(engraver.id,bridge.id)
  a.equal(setupLabel(engraver),'Engraver support spacing')
  a.equal(setupLabel(bridge),'Inspection bridge depth')
  a.notEqual(setupId(engraver),setupId(bridge))
  a.equal(setupId(engraver),setupId(engraverAgain))
  a.notEqual(scenarioId(engraver),scenarioId(engraverAgain))
  a.equal(setupId(bridge),setupId(await getItem('06-03','transfer',0,'B')))
  a.equal(setupIds('06-03','apply').length,1,'different weights still ask for the same rail rotation')
})

test('a revised drawing is familiar unless the requirement changes representation',async()=>{
  const aForm=await getItem('06-03','test2')
  const bForm=await getItem('06-03','test2',0,'B')
  a.equal(aForm.version,bForm.version)
  a.notEqual(setupId(aForm),setupId(bForm))
  const original={...aForm,version:1}
  delete original.setup
  a.equal(setupId(aForm),setupId(original))
  a.equal(setupLabel(bForm),'Data table')
})
