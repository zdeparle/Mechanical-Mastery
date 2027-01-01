import test from 'node:test'
import assert from 'node:assert/strict'
import {Failure,synchronize,validateBatch,type Journal} from '../../server/sync'
import {localSnapshot,snapshotParts} from '../../src/account/snapshot'
import {transferable,type Entry} from '../../src/core/records'

const account='c'.repeat(32)
function fixture(){
  const entries:Entry[]=Array.from({length:620},(_,i)=>{
    const id='n'+i
    return {key:'note:'+id,rev:'rev-'+i,at:500+i,value:i%12===0?null:{
      id,text:'A second observation\n計'.repeat(46),title:'Surface',route:'/study'
    }}
  })
  assert.ok(entries.every(transferable))
  const db:Journal={id:account,revision:4000,entries:entries.map((entry,i)=>({revision:2*i+1,entry}))}
  const request={account,cursor:0,changes:[],readAhead:true}
  return {db,entries,request}
}

test('a refresh skips only identical data and resumes from the server revision',async()=>{
  const {db,entries,request}=fixture()
  const reversed=entries.slice().reverse()
  const snapshot=await localSnapshot(account,reversed)
  assert.ok(snapshot&&/^[a-f0-9]{64}$/.test(snapshot))
  assert.ok(Array.from(snapshotParts(entries)).length>1)
  assert.equal(reversed[0],entries.at(-1))
  const read=validateBatch({...request,snapshot})
  const found=synchronize(db,read)
  assert.deepEqual(found,{changed:false,result:{account,cursor:4000,changes:[],acknowledged:[],more:false}})
  const entry={...entries[1],value:null,at:3000,rev:'gone'}
  assert.ok(synchronize(db,{account,cursor:4000,changes:[entry]}).changed)
  const next=synchronize(db,{account,cursor:found.result.cursor,changes:[]})
  assert.equal(next.result.cursor,4001)
  assert.deepEqual(next.result.changes,[entry])
  const old=synchronize(db,read)
  assert.equal(old.result.changes.length,entries.length)
  assert.deepEqual(old.result.changes.at(-1),entry)
})

test('an omitted deletion, a changed value with a reused revision or the wrong account cannot suppress a download',async()=>{
  const {db,entries,request}=fixture()
  const other='d'.repeat(32)
  const changed={...entries[1],value:{...entries[1].value as object,text:'Different note'}}
  assert.ok(transferable(changed))
  const wrong=await localSnapshot(other,entries)
  for(const snapshot of [undefined,null,123,{},'unrecognized',wrong,
    await localSnapshot(account,entries.slice(1)),
    await localSnapshot(account,[entries[0],changed,...entries.slice(2)]),
    await localSnapshot(account,[{...entries[0],at:99},...entries.slice(1)])]){
    const result=synchronize(db,validateBatch({...request,snapshot}))
    assert.equal(result.result.changes.length,entries.length)
    assert.equal(result.changed,false)
  }
  assert.throws(()=>synchronize(db,validateBatch({...request,snapshot:wrong,account:other})),
    (e:unknown)=>e instanceof Failure&&e.code==='account-changed')
})

test('old readers, ongoing pulls and uploads that change the snapshot retain ordinary paging',async()=>{
  const {db,entries,request}=fixture()
  const snapshot=await localSnapshot(account,entries)
  const legacy=validateBatch({...request,readAhead:false,snapshot})
  assert.ok(!legacy.snapshot)
  assert.equal(synchronize(db,legacy).result.changes.length,280)
  const next=validateBatch({...request,cursor:1,snapshot})
  assert.ok(!next.snapshot)
  assert.equal(synchronize(db,next).result.changes.length,entries.length-1)
  const edit={...entries[2],value:null,rev:'edit',at:9999}
  const write=validateBatch({...request,changes:[edit],snapshot})
  assert.ok(!write.readAhead)
  const saved=synchronize(db,write)
  assert.ok(saved.changed)
  assert.deepEqual(saved.result.acknowledged,[{key:edit.key,rev:edit.rev}])
  assert.equal(saved.result.changes.length,280)
})

test('an offline edit can skip an unchanged download only after it wins, including a retry after a lost response',async()=>{
  const {db,entries}=fixture()
  const edit={...entries[2],value:null,rev:'from-offline',at:9999}
  const snapshot=await localSnapshot(account,entries.with(2,edit))
  const write=validateBatch({account,cursor:0,changes:[edit],snapshot})
  assert.ok(write.snapshot&&!write.readAhead)
  const result={account,cursor:4001,changes:[],more:false,acknowledged:[{key:edit.key,rev:edit.rev}]}
  assert.deepEqual(synchronize(db,write),{changed:true,result})
  assert.deepEqual(db.entries.at(-1)?.entry,edit)
  assert.deepEqual(synchronize(db,write),{changed:false,result})
  // Even an exact comparison cannot discard the response to a losing edit.
  const conflict=synchronize(db,{...write,changes:[entries[2]]})
  assert.deepEqual(conflict.result.acknowledged,[])
  assert.deepEqual(conflict.result.changes[0],edit)
  assert.equal(conflict.result.changes.length,280)
  // Another device edited a different key in the meantime.
  const other={...entries[1],value:null,rev:'another-device',at:10100}
  assert.ok(synchronize(db,{account,cursor:4001,changes:[other]}).changed)
  const late=synchronize(db,write)
  assert.equal(late.result.changes.length,280)
  assert.deepEqual(late.result.acknowledged,result.acknowledged)
  assert.ok(late.result.more)
})

test('if the comparison API fails the entire ordinary download is still available',async t=>{
  const {db,entries,request}=fixture()
  t.mock.method(globalThis.crypto.subtle,'digest',async()=>{throw Error('Unavailable on this device.')})
  const snapshot=await localSnapshot(account,entries)
  assert.equal(snapshot,undefined)
  const result=synchronize(db,validateBatch({...request,snapshot}))
  assert.deepEqual(result.result.changes,entries)
  assert.equal(result.changed,false)
})
