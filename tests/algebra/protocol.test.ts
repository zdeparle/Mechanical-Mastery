import test from 'node:test'
import assert from 'node:assert/strict'
import {handInRecord,newer,parseArchive,transferable,type Entry} from '../../src/core/records'
import {checkIn,formulaKey,formulaProgress,type Response} from '../../src/degree/algebra/record'
import {deriveAt} from '../../src/degree/derivations'
import {validFormula} from '../../src/degree/algebra/validation'

const row=deriveAt('physics1','01')!
const key=(part:Parameters<typeof formulaKey>[1])=>formulaKey(row,part)
const record=(key:string,value:unknown,at=1):Entry=>({key,at,rev:'v'+at,value})
const entry:Response={entry:'(6*d/T - 4*u - 2*v)/T',correct:true,guided:false}
function book(){
  const saved=new Map<string,Entry>()
  let at=0
  const db={
    get<T>(id:string){return saved.get(id)?.value as T|undefined},
    entry<T>(id:string){return saved.get(id) as Entry<T>|undefined},
    put<T>(id:string,value:T){
      const update=record(id,value,++at)
      if(!transferable(update)||!newer(update,saved.get(id)))return false
      saved.set(id,update)
      return true
    }
  }
  return {db,read:()=>formulaProgress(db,row),entries:()=>[...saved.values()]}
}

test('drafts, checked expressions and working notes survive export independently',()=>{
  const {db,read,entries}=book()
  assert.equal(read().at,-1)
  assert.equal(read().label,'Untried')
  assert.equal(read().path,'/courses/physics1/01#derive')
  assert(db.put(key('notes'),'Try integrating a straight line twice.'))
  assert.equal(read().label,'Working notes saved')
  assert(db.put(key('input'),'6*d'))
  assert.equal(read().label,'Formula draft')
  assert.equal(read().submitted,false)
  assert(db.put(key('input'),entry.entry))
  assert(checkIn(db,row,entry.entry,true))
  assert.equal(read().editing,false)
  assert.equal(read().independent,true)
  assert.equal(read().revisit,false)
  assert(db.put(key('solution'),true))
  assert.equal(read().seenHelp,true)
  assert.equal(read().independent,true)
  assert(db.put(key('input'),''))
  assert.equal(read().editing,true)
  assert(db.put(key('input'),'6*d/T²'))
  assert.equal(read().editing,true)
  assert.equal(read().correct,true)
  assert(checkIn(db,row,'6*d/T²',false))
  assert.equal(read().correct,false)
  assert.equal(read().independent,true)
  assert.deepEqual(db.get(key('first')),entry)
  assert.deepEqual(db.get(key('last')),{entry:'6*d/T²',correct:false,guided:true})
  const archive={schema:2,app:'mechanical-mastery',entries:entries()}
  assert.deepEqual(parseArchive(JSON.stringify(archive)),entries())
  const changed={...row,edition:'abcdef123456'}
  assert.equal(formulaProgress(db,changed).at,-1)
  assert.notEqual(formulaKey(changed,'first'),key('first'))
})

test('a corrected or guided attempt is never reclassified as an unaided first check',()=>{
  const {db,read}=book()
  assert(checkIn(db,row,'(v-u)/T',false))
  assert.equal(read().label,'First check missed')
  assert.equal(read().revisit,true)
  assert(db.put(key('hint'),true))
  assert(checkIn(db,row,entry.entry,true))
  assert.equal(read().corrected,true)
  assert.equal(read().independent,false)
  assert.equal(read().revisit,true)
  assert.equal(db.get<Response>(key('first'))?.guided,false)
  assert.equal(db.get<Response>(key('last'))?.guided,true)
  for(const part of ['hint','solution'] as const){
    const other=book()
    assert(other.db.put(key(part),true))
    assert.equal(other.read().seenHelp,true)
    assert.equal(other.read().revisit,true)
    assert.equal(other.read().submitted,false)
    assert(checkIn(other.db,row,entry.entry,true))
    assert.equal(other.read().label,'First check with help')
    assert.equal(other.read().independent,false)
    assert.equal(other.read().correct,true)
    assert.equal(other.read().corrected,false)
  }
})

test('conflicting merges prefer the earliest first event and the newest editable work',()=>{
  for(const [part,value,fixed] of [
    ['notes','left',false],['input','v/T',false],['first',entry,true],['last',entry,false],
    ['solution',true,true],['hint',true,true]
  ] as const){
    const id=key(part)
    const early=record(id,value,1),late=record(id,value,2)
    assert(transferable(early))
    assert.equal(handInRecord(id),fixed)
    assert.equal(newer(early,late),fixed)
    assert.equal(newer(late,early),!fixed)
    assert.equal(transferable(record(id,null)),!fixed)
  }
  const {db,read}=book()
  assert(db.put(key('first'),entry))
  assert.equal(read().correct,true)
  assert(db.put(key('last'),{...entry,correct:false}))
  assert.equal(read().correct,false)
  assert.equal(read().independent,true)
  assert(!checkIn({...db,put:()=>false},row,'T',false))
  const fresh=book()
  assert(!checkIn({...fresh.db,put:()=>false},row,'T',false))
  assert.equal(fresh.read().submitted,false)
})

test('import and sync reject malformed payloads and extra fields',()=>{
  for(const v of [false,'',true,[],{},0,{entry:1,correct:false,guided:false},{...entry,correct:'yes'},
    {...entry,guided:null},{...entry,entry:' '},{...entry,entry:'x'.repeat(145)},{...entry,answers:[entry]}]){
    for(const part of ['first','last'] as const)assert(!transferable(record(key(part),v)))
  }
  for(const id of [key('first').replace(':01:',':15:'),key('first')+'-new',key('first').replace(row.edition,'a000')]){
    assert(!validFormula(id,entry))
    assert(!transferable(record(id,entry)))
  }
  assert(!transferable(record(key('hint'),false)))
  assert(!transferable(record(key('solution'),1)))
  for(const [part,n] of [['input',144],['notes',2400]] as const){
    assert(transferable(record(key(part),'x'.repeat(n))))
    assert(!transferable(record(key(part),'x'.repeat(n+1))))
    assert(!transferable(record(key(part),{})))
  }
})
