import {test} from 'node:test'
import assert from 'node:assert/strict'
import {guidedAt,stopKey,exampleProgress} from '../../src/degree/tutorial/record'
import {priorExamples,earlierSteps} from '../../src/degree/tutorial/prior'
import historical from '../../src/degree/tutorial/earlier.json' with {type:'json'}
import {transferable,type Entry} from '../../src/core/records'

function fixture(){
  const cache=new Map<string,Entry>()
  return {
    set(key:string,value:unknown){
      const row={key,value,at:42,rev:'old'}
      assert(transferable(row))
      cache.set(key,row)
    },
    get<T>(key:string){return cache.get(key)?.value as T|undefined},
    entry<T>(key:string){return cache.get(key) as Entry<T>|undefined},
  }
}
test('old responses keep their own wording and never record a fresh attempt',()=>{
  const seen=new Set<string>()
  for(const earlier of historical){
    const current=guidedAt(earlier.course,earlier.week)!
    assert.equal(current.example,earlier.example)
    assert(!seen.has(earlier.edition))
    seen.add(earlier.edition)
    assert.notEqual(current.edition,earlier.edition)
    assert.equal(earlier.start.options.length,3)
    assert.equal(earlier.pause.options.length,3)
    for(const choice of [0,1,2,null]){
      const db=fixture()
      assert.deepEqual(priorExamples(db,current),[])
      db.set(stopKey(earlier,'pause','response'),{choice:2})
      assert.deepEqual(priorExamples(db,current),[])
      db.set(stopKey(earlier,'start','draft'),0)
      const draft=earlierSteps(db,earlier)
      assert.equal(draft.length,1)
      assert.equal(draft[0].status,'Draft')
      assert.equal(draft[0].text,earlier.start.options[0])
      db.set(stopKey(earlier,'start','response'),{choice})
      const [first,next]=priorExamples(db,current)[0].steps
      assert.equal(first.status,choice===null?'Skipped':'Your choice')
      assert.equal(first.text,choice===null?undefined:earlier.start.options[choice])
      assert.equal(next.text,earlier.pause.options[2])
      assert.equal(next.question.prompt,earlier.pause.prompt)
      assert.deepEqual(priorExamples(db,earlier),[])
      assert.deepEqual(priorExamples(db,{...current,week:'00'}),[])
      assert.deepEqual(exampleProgress(db,current),{tried:0,skipped:0,pending:false,at:-1})
    }
  }
  assert(seen.size>=4)
})
