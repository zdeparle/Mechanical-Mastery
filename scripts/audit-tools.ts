import assert from 'node:assert/strict'
import katex from 'katex'
import {allTools,converterInfo} from '../src/tools/catalog'
import {quantities} from '../src/tools/conversion/catalog'
import {convertQuantity,unitChoices} from '../src/bank/units'
import {shortcuts} from '../src/tools/find'
import {evaluate,readout,starting} from '../src/tools/engine'
import {draftKeys} from './tool-keys'
import {keys} from '../src/tools/keys'
import {toolIds,validToolDraft} from '../src/tools/schema'
import {skillFor} from '../src/course/catalog'
import {previousLink} from '../src/core/previous'

export async function checkTools(){
  const all=await allTools()
  assert.deepEqual(draftKeys(all),keys,'Check the compatibility of existing drafts, then regenerate with npm run tools:keys')
  const cases=all.flatMap(t=>t.cases)
  const names=[converterInfo,...all]
  const counts={tools:names.length,calculations:cases.length,examples:0,conversions:quantities.length}
  assert.deepEqual(names.map(t=>t.id),[...toolIds])
  assert.deepEqual(names.map(t=>t.title),shortcuts.map(t=>t.name))
  assert.equal(new Set(quantities.map(s=>s.id)).size,quantities.length)
  assert(quantities.length>=44)
  for(const q of quantities){
    assert(q.units.length>1&&!!skillFor(q.lesson),q.id)
    assert.equal(new Set(q.units).size,q.units.length,q.id)
    for(const u of q.units)assert(Number.isFinite(convertQuantity(2,u,q.si)),q.id)
    const x=q.example
    assert(x.from!==x.to&&q.units.includes(x.to)&&q.units.includes(x.from),q.id+' example')
    assert(Number.isFinite(convertQuantity(x.value,x.from,x.to)),q.id)
  }
  for(const link of shortcuts){
    assert.equal(previousLink('/','#/tools/'+link.id),'/tools/'+link.id)
    assert(link.related.length&&link.related.every(id=>!!skillFor(id)))
    for(const [lesson,setup] of Object.entries(link.byLesson??{})){
      assert(link.related.includes(lesson))
      assert(all.find(t=>t.id===link.id)?.cases.some(c=>c.id===setup&&c.lesson===lesson))
    }
  }
  for(const t of all){
    assert(skillFor(t.lesson)&&t.cases.length&&t.sources.length&&t.sources.every(s=>s.label&&new URL(s.url).protocol==='https:'), t.id)
    assert.equal(new Set(t.cases.map(c=>c.id)).size,t.cases.length)
    for(const c of t.cases){
      const key='tool:'+t.id+':'+c.id
      assert(skillFor(c.lesson??t.lesson),key)
      const fields=c.inputs.map(f=>f.key).sort()
      assert(c.examples.length>=2&&c.setup&&c.limits&&c.reasoning.length>0,key)
      assert.equal(new Set(fields).size,fields.length)
      assert.equal(new Set(c.examples.map(x=>x.label)).size,c.examples.length)
      katex.renderToString(c.equation,{strict:'error',throwOnError:true,trust:false})
      counts.examples+=c.examples.length
      for(const x of c.examples)assert.deepEqual(Object.keys(x.values).sort(),fields,key+' / '+x.label)
      for(const index of [null,...c.examples.keys()]){
        const d=starting(c,index)
        const state=evaluate(c,d)
        assert(state.result,key+' / '+index+' '+(state.error||state.bad.map(f=>f.key).join(', ')))
        assert(state.result.interpretation.trim(),key)
        d.baseline=state.values
        assert(validToolDraft(key,d),key)
        const {readings}=state.result
        assert.equal(new Set(readings.map(r=>r.key)).size,readings.length,key)
        for(const r of readings){
          for(const unit of unitChoices(r.unit)){
            d.display['o.'+r.key]=unit
            const line=readout(r,d,state.result)
            assert.equal(line.now,line.before)
            assert.equal(line.unit,unit)
            assert(!/NaN|Infinity/.test(line.now))
          }
        }
        assert(validToolDraft(key,d),key+' display')
      }
    }
  }
  return counts
}
