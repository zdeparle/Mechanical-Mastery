import test from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {synchronize,validateBatch,Failure,type Journal} from '../../server/sync'
import {Accounts} from '../../server/account'
import {SQLiteStore} from '../../server/sqlite'
import {batchLimit,maxBody} from '../../src/account/protocol'
import {transferable} from '../../src/core/records'

const account='a'.repeat(32)
function note(i:number,text='Reading'){
  const id='n'+i
  return {key:'note:'+id,rev:'first-'+i,at:i+100,value:{id,title:'Measurement',route:'/study',text}}
}
function journal(count:number,text?:string):Journal{
  const entries=Array.from({length:count},(_,i)=>({revision:2*(i+1),entry:note(i,text)}))
  assert.ok(entries.every(row=>transferable(row.entry)))
  return {id:account,revision:2*count,entries}
}
function pull(db:Journal,cursor=0,readAhead?:unknown){
  const request=validateBatch({account,cursor,changes:[],readAhead})
  const {changed,result}=synchronize(db,request)
  assert.equal(changed,false)
  assert.equal(result.account,account)
  assert.equal(result.acknowledged.length,0)
  return result
}

test('only an explicit read can request a larger page, and either client can resume the other',()=>{
  const db=journal(5300)
  const first=pull(db)
  assert.equal(first.changes.length,280)
  assert.equal(first.cursor,560)
  for(const mode of [false,1,'true',null])assert.deepEqual(pull(db,0,mode),first)
  const next=pull(db,first.cursor,true)
  assert.equal(next.changes.length,4096)
  assert.equal(next.more,true)
  assert.deepEqual(pull(db,first.cursor,true),next)
  const restored=[...first.changes,...next.changes]
  let page=next
  while(page.more){
    const before=page.cursor
    page=pull(db,before)
    assert.ok(page.changes.length<=batchLimit&&page.cursor>before)
    restored.push(...page.changes)
  }
  assert.equal(page.cursor,db.revision)
  assert.deepEqual(restored,db.entries.map(r=>r.entry))
  assert.ok(!pull(db,page.cursor,true).changes.length)
  const wrong=(e:unknown)=>e instanceof Failure&&e.code==='account-changed'
  assert.throws(()=>synchronize(db,{account:'b'.repeat(32),cursor:0,changes:[],readAhead:true}),wrong)
  assert.throws(()=>pull(db,db.revision+1,true),wrong)
})

test('a multi-entry download counts the UTF-8 bytes of the full reply and never splits a note',()=>{
  const db=journal(227,'計'.repeat(6000))
  const restored=[]
  let pages=0
  for(let cursor=0;cursor<db.revision;){
    const part=pull(db,cursor,true)
    assert.ok(part.cursor>cursor)
    assert.ok(Buffer.byteLength(JSON.stringify(part))<=maxBody)
    assert.ok(part.changes.length<batchLimit)
    restored.push(...part.changes)
    cursor=part.cursor
    pages++
  }
  assert.equal(pages,3)
  assert.deepEqual(restored,db.entries.map(r=>r.entry))
})

test('uploads keep their old size, acknowledgements and conflict rules despite a read hint',()=>{
  const db=journal(1350)
  const edit={...note(9,'Second reading'),rev:'second',at:20000}
  const request={account,cursor:0,changes:[edit]}
  assert.deepEqual(validateBatch({...request,readAhead:true}),request)
  assert.throws(()=>validateBatch({...request,changes:db.entries.slice(0,batchLimit+1).map(r=>r.entry),readAhead:true}))
  const updated=synchronize(db,{...request,readAhead:true})
  assert.ok(updated.changed)
  assert.deepEqual(updated.result.acknowledged,[{key:edit.key,rev:edit.rev}])
  assert.equal(updated.result.changes.length,batchLimit)
  assert.ok(!synchronize(db,{...request,readAhead:true}).changed)
  const old=synchronize(db,{...request,changes:[note(9)],readAhead:true})
  assert.ok(!old.changed)
  assert.deepEqual(old.result.acknowledged,[])
  assert.deepEqual(old.result.changes[0],edit)
  assert.equal(old.result.changes.length,batchLimit)
})

test('a resumed pull includes edits to both an earlier page and a later page',()=>{
  const db=journal(4600)
  const first=pull(db,0,true)
  const received=new Map(first.changes.map(e=>[e.key,e]))
  const edits=[4,4400].map(i=>({...note(i,'From the other device'),rev:'second-'+i,at:20000}))
  const other=synchronize(db,{account,cursor:db.revision,changes:edits})
  assert.equal(other.result.acknowledged.length,2)
  const next=pull(db,first.cursor,true)
  assert.equal(next.cursor,db.revision)
  assert.ok(!next.more)
  for(const e of next.changes)received.set(e.key,e)
  assert.equal(received.size,db.entries.length)
  for(const {entry} of db.entries)assert.deepEqual(received.get(entry.key),entry)
})

test('a larger pull still requires the active session for that exact account',async t=>{
  const memory=new SQLiteStore(':memory:')
  t.after(()=>memory.close())
  const service=new Accounts(memory)
  const create=async(handle:string)=>{
    const user=await service.run({action:'register',handle,password:randomUUID()},'')
    assert.ok(user.cookie&&'user' in user.body&&user.body.user)
    return {id:user.body.user.id,cookie:user.cookie}
  }
  const first=await create('one_desk'),other=await create('other_desk')
  const read={action:'sync',account:first.id,changes:[],cursor:0,readAhead:true}
  for(let i=0;i<2;i++){
    const changes=Array.from({length:batchLimit},(_,j)=>note(i*batchLimit+j))
    await service.run({...read,cursor:i*batchLimit,changes},first.cookie)
  }
  const refused=(status:number)=>(e:unknown)=>e instanceof Failure&&e.status===status
  await assert.rejects(service.run(read,other.cookie),refused(409))
  await assert.rejects(service.run(read,''),refused(401))
  const theirs=await service.run({...read,account:other.id},other.cookie)
  assert.ok('changes' in theirs.body&&theirs.body.changes.length===0)
  const mine=await service.run(read,first.cookie)
  assert.ok('changes' in mine.body&&mine.body.changes.length===2*batchLimit)
  await service.run({action:'logout',account:first.id},first.cookie)
  await assert.rejects(service.run(read,first.cookie),refused(401))
})
