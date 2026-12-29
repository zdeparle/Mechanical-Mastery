import assert from 'node:assert/strict'
import test from 'node:test'
import {Vault} from '../../src/core/vault'
import {currentPDF,forgetPDF,selectPDF,clearLocalFiles,observeFiles} from '../../src/core/localFiles'

const file=new Blob(['%PDF-1.4\n%local-only-test\n%%EOF\n'])
test('an account change and guest reset release local copies, including a pending selection',async()=>{
  const desk=new Vault()
  let updates=0
  const stop=observeFiles(()=>updates++)
  try{
    assert.equal(await selectPDF('a',file),'selected')
    const previous=currentPDF('a')!
    assert.equal(await (await fetch(previous)).text(),await file.text())
    await desk.switchTo('test-reader-00')
    assert.equal(currentPDF('a'),undefined)
    await assert.rejects(fetch(previous))
    assert.equal(await selectPDF('a',file),'selected')
    assert.equal(await selectPDF('b',file),'selected')
    await desk.switchTo('guest',true)
    assert.equal(currentPDF('a'),undefined)
    assert.equal(currentPDF('b'),undefined)
    const pending=selectPDF('a',file)
    clearLocalFiles()
    assert.equal(await pending,'cancelled')
    assert.equal(currentPDF('a'),undefined)
    assert.equal(await selectPDF('b',file),'selected')
    await desk.clear()
    assert.equal(currentPDF('b'),undefined)
    assert.equal(updates,7)
  }finally{stop();clearLocalFiles()}
})
test('one book can be changed or forgotten without revoking a different reference',async()=>{
  try{
    await selectPDF('one',file)
    await selectPDF('two',file)
    const first=currentPDF('one')!,second=currentPDF('two')!
    assert.equal(await selectPDF('one',new Blob(['plain text'])),'invalid')
    assert.equal(currentPDF('one'),first)
    const oldRead=selectPDF('one',file),newRead=selectPDF('one',file)
    assert.deepEqual(await Promise.all([oldRead,newRead]),['cancelled','selected'])
    assert.notEqual(currentPDF('one'),first)
    await assert.rejects(fetch(first))
    forgetPDF('one')
    assert.equal(currentPDF('one'),undefined)
    assert.equal(currentPDF('two'),second)
  }finally{clearLocalFiles()}
})
