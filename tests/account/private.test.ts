import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {BlobPreconditionFailedError,BlobNotFoundError} from '@vercel/blob'
import {PrivateStore} from '../../server/blob'
import {Accounts} from '../../server/account'
import {randomUUID} from 'node:crypto'

const key='a'.repeat(64),bytes=new Uint8Array([1,2,3])
function setup(){
  let tag='"initial"',stored=bytes.slice(),weak=true,conflict=false,removed=false
  const calls:string[]=[]
  const store=new PrivateStore('preview',{
    async get(path,options){
      assert(path.startsWith('workspace/v1/preview/'))
      assert.equal(options?.access,'private')
      assert.equal(options?.useCache,false)
      assert.equal(new Headers(options?.headers).get('accept-encoding'),'identity')
      calls.push('read')
      return removed?null:{statusCode:200,stream:new Response(stored).body,blob:{etag:(weak?'W/':'')+tag}}
    },
    async head(){
      calls.push('head')
      if(removed)throw new BlobNotFoundError()
      return {etag:tag}
    },
    async put(_path,data,options){
      calls.push('write')
      if(removed)assert.equal(options.allowOverwrite,false)
      else assert.equal(options.ifMatch,tag)
      assert(!options.allowOverwrite)
      if(conflict)throw new BlobPreconditionFailedError()
      stored=new Uint8Array(data)
      tag='"'+randomUUID()+'"'
      removed=false
    },
    async del(_path,options){
      calls.push('delete')
      assert.equal(options?.ifMatch,tag)
      if(conflict)throw new BlobPreconditionFailedError()
      removed=true
    }
  })
  return {store,calls,change:(s:string)=>{tag=s},race:()=>{conflict=true},strong:()=>{weak=false},remove:()=>{removed=true}}
}

test('private downloads with weak validators use confirmed strong metadata for changes and removal',async()=>{
  const {store,calls}=setup()
  const file=await store.read(key)
  assert.deepEqual(file?.value,bytes)
  assert.equal(file?.etag,'W/"initial"')
  assert.deepEqual(calls,['read'])
  assert(await store.replace(key,file!.etag,bytes))
  const changed=await store.read(key)
  assert(await store.erase(key,changed!.etag))
  assert.equal(await store.read(key),null)
  assert.deepEqual(calls,['read','head','write','read','head','delete','read'])
})
test('an edit, a deletion or an inconclusive metadata read never permits a stale overwrite',async()=>{
  for(const next of ['"updated"','W/"initial"','','removed']){
    const {store,calls,remove,change}=setup()
    const file=await store.read(key)
    if(next==='removed')remove()
    else change(next)
    assert(!await store.replace(key,file!.etag,bytes))
    assert(!await store.erase(key,file!.etag))
    assert.deepEqual(calls,['read','head','head'])
  }
})
test('a concurrent commit after metadata wins, with no unconditional retry',async()=>{
  const {store,race,calls}=setup()
  const file=await store.read(key)
  race()
  assert(!await store.replace(key,file!.etag,bytes))
  assert(!await store.erase(key,file!.etag))
  assert.deepEqual(calls,['read','head','write','head','delete'])
})
test('strong downloads need no metadata lookup and empty revisions cannot create records',async()=>{
  const {store,strong,calls}=setup()
  strong()
  const file=await store.read(key)
  assert(!await store.replace(key,'',bytes))
  assert(!await store.erase(key,''))
  assert(await store.replace(key,file!.etag,bytes))
  assert.deepEqual(calls,['read','write'])
})
test('two logins and account deletion work after a compressed progress save',async()=>{
  const {store,remove}=setup()
  remove()
  const service=new Accounts(store)
  const profile={handle:'synthetic',password:randomUUID()}
  const a=await service.run({action:'register',...profile},'')
  const account=('user' in a.body&&a.body.user?.id)||''
  assert(account&&a.cookie)
  const note={key:'mistake-note:trial',rev:'initial',at:1,value:'A'.repeat(1300)}
  const update=await service.run({action:'sync',cursor:0,account,changes:[note]},a.cookie)
  assert('cursor' in update.body&&update.body.cursor===1)
  const b=await service.run({action:'login',...profile},'')
  assert(b.cookie)
  const pull=await service.run({action:'sync',cursor:0,account,changes:[]},b.cookie)
  assert('changes' in pull.body&&pull.body.changes[0].value===note.value)
  await service.run({action:'delete',account,password:profile.password},a.cookie)
  assert.deepEqual((await service.status(b.cookie)).body,{mode:'private',user:null})
})
