import {test} from 'node:test'
import assert from 'node:assert/strict'
import {decodeJournal,hold,incoming,isHeld,rescueCopy,storedRow} from '../../src/core/localRecords'
import {parseArchive} from '../../src/core/records'

const record={key:'minutes',rev:'local-1',at:100,value:15}
const row={path:'guest/minutes',record,pending:false}
const packet={id:'first',scope:'guest',record,pending:false}
test('reopened drafts and cross-tab updates must match their profile, path and payload',()=>{
  assert(storedRow('guest','guest/minutes',row))
  assert(storedRow('guest','guest/minutes',decodeJournal(JSON.stringify(row))))
  assert.equal(storedRow('guest','guest/goal',row),false)
  assert.equal(storedRow('second','guest/minutes',row),false)
  assert.equal(storedRow('guest','guest/minutes',{...row,record:{...record,key:'first-position',value:.2}}),false)
  assert(incoming('guest',packet))
  assert.equal(incoming('second',packet),false)
  for(const invalid of [null,undefined,'',true,5,[],{record}]){
    assert.equal(storedRow('guest','guest/minutes',invalid),false)
    assert.equal(incoming('guest',invalid),false)
  }
  for(const invalid of [{pending:'no'},{authoritative:'yes'},{record:{...record,value:200}},
    {record:{...record,key:'sheet:unknown',value:{}}}]){
    assert.equal(storedRow('guest','guest/minutes',{...row,...invalid}),false)
    assert.equal(incoming('guest',{...packet,...invalid}),false)
  }
})
test('local recovery keeps damaged text while excluding other profiles and cannot be mistaken for progress',()=>{
  const invalid={path:'guest/note:miss',record:{key:'note:miss',value:{text:'My broken note'}}}
  const a=hold('guest','aa','database',invalid.path,invalid)
  const b=hold('guest','bb','journal','guest/goal','{"record":')
  assert(isHeld('guest',a.path,a))
  assert.equal(isHeld('guest','guest/minutes',a),false)
  assert.equal(storedRow('guest',a.path,a),false)
  const c=hold('guest','cc','database','guest/note:private',{...invalid,path:'elsewhere/note:private',secret:'wrong profile'})
  const d=hold('elsewhere','dd','journal','elsewhere/goal','wrong profile')
  assert.throws(()=>hold('guest','ee','journal','elsewhere/goal',''))
  const out=rescueCopy('guest',[a,b,c,d])
  assert.equal(out.omitted,2)
  assert.equal(out.entries.length,2)
  assert.match(out.entries[0].data,/My broken note/)
  assert.equal(out.entries[1].data,'{"record":')
  assert(!JSON.stringify(out).includes('wrong profile'))
  assert.throws(()=>parseArchive(JSON.stringify(out)))
})
