import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vault} from '../../src/core/vault'
import {assemble,chapterPlan,finish} from '../../src/core/sheets'

test('a signed-in browser keeps the server hand-in when an older offline copy is imported',async()=>{
  const db=new Vault()
  await db.switchTo('temporary-desk')
  const sheet=await assemble(chapterPlan('06','A'),[],'saved-exam')
  const key='submit:'+sheet.id
  const first=sheet.started+30000
  const local={key,rev:'phone',at:first,value:finish(sheet,'phone',first)}
  sheet.questions[1].answer=['19.5']
  const sent={key,rev:'desktop',at:first+2000,value:finish(sheet,'desktop',first+2000)}
  assert.equal(db.merge([local]),1)
  assert.equal(db.dirty,1)
  assert.equal(db.merge([sent],true),1)
  assert.equal(db.dirty,0)
  assert.equal(db.entry(key)?.rev,sent.rev)
  assert.equal(db.merge([local]),0)
  assert.equal(db.entry(key)?.rev,sent.rev)
  assert.equal(db.dirty,0)
  // Two unconfirmed submissions still use the earlier timestamp in guest
  // work and in a private workspace that has not received an answer.
  for(const profile of ['guest','new-workspace']){
    await db.switchTo(profile)
    assert.equal(db.merge([sent]),1)
    assert.equal(db.merge([local]),1)
    assert.equal(db.entry(key)?.rev,local.rev)
  }
})
