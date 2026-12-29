import test from 'node:test'
import assert from 'node:assert/strict'
import {getItem,slots} from '../../src/bank'
import {hasWorkshop} from '../../src/bank/scenario'
import {answer} from '../recovery/examples'
import {parseArchive,transferable} from '../../src/core/records'
import {validateBatch} from '../../server/sync'

test('the same question snapshot survives export, both import schemas and synchronization',async()=>{
  for(const seed of [0,2,3]){
    const item=await getItem('04-01','exit',seed)
    const a=answer(item,1)
    const entry={key:'answer:'+a.id,rev:'fixture',at:a.at,value:a}
    assert.equal(item.setup,seed===0?'primary':seed===2?'alternate':'workshop')
    assert.ok(transferable(entry))
    for(const schema of [1,2]){
      const copy=parseArchive(JSON.stringify({app:'mechanical-mastery',schema,entries:[entry]}))
      assert.deepEqual(copy,[entry])
      assert.deepEqual(validateBatch({account:'fixture',cursor:0,changes:copy}).changes[0],entry)
    }
  }
})
test('a third practice setup stays within the published allowlist',async()=>{
  const q=await getItem('04-01','exit',3)
  const a=answer(q,1)
  const entry={key:'answer:'+a.id,rev:'fixture',at:a.at,value:a}
  for(const skill of ['01-01','04-01','09-03','12-04','00-00']){
    for(const slot of slots){
      const changed={...q,skill,slot,id:skill+'-'+slot}
      const altered={...entry,value:{...a,item:changed}}
      if(!hasWorkshop(skill,slot)){
        assert(!transferable(altered))
        assert.throws(()=>validateBatch({account:'fixture',cursor:0,changes:[altered]}))
      }
      if(['test1','test2','exam','diagnostic','transfer'].includes(slot))assert(!hasWorkshop(skill,slot))
    }
  }
  for(const version of [0,1,2,4])assert(!transferable({...entry,value:{...a,item:{...q,version}}}))
  const unregistered={...entry,value:{...a,item:{...q,setup:'another'}}}
  assert(!transferable(unregistered))
})
