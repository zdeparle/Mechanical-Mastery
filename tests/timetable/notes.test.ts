import test from 'node:test'
import assert from 'node:assert/strict'
import {validPayload} from '../../src/core/payload'
import type {Entry} from '../../src/core/records'
import {assignmentFor} from '../../src/degree/entry/assignment'
import {checkAt} from '../../src/degree/books/library'
import {weeks} from '../../src/degree/editions'
import {connections} from '../../src/degree/connections'
import {findCourse,href} from '../../src/degree/catalog'
import {readingId} from '../../src/degree/reading-id'
import {noteFor,noteId,responseKey,termNotes,toText} from '../../src/degree/timetable/notes'
import {referrals} from '../../src/degree/timetable/references'
import evidence from './evidence.json'

test('each week keeps an ungraded reflection and a separate revision under its own question',()=>{
  const keys=new Set<string>()
  for(let term=1;term<=8;term++)for(let week=1;week<=14;week++){
    for(const margin of ['reason','revision'] as const){
      const key=responseKey(term,week,margin)
      const note=noteFor(term,week,'r'.repeat(2400))
      assert.equal(validPayload(key,note),true,key)
      assert.equal(validPayload(key,null),true,key)
      for(const bad of [{...note,grade:'met'},{...note,title:' '},{...note,prompt:''},{...note,text:note.text+'!'},
        {...note,text:{}},{...note,prompt:'x'.repeat(1401)},{...note,title:'x'.repeat(141)},[],42]){
        assert.equal(validPayload(key,bad),false,key)
      }
      keys.add(key)
    }
  }
  assert.equal(keys.size,224)
  const key=responseKey(8,14,'revision')
  for(const k of [key+':x',key.slice(0,-1),key.replace('08-14','09-14'),key.replace('08-14','08-15'),
    key.replace('08-14','00-14'),key.replace('08-14','08-00'),key.replace('08-14:','08-14:0')]){
    assert.equal(validPayload(k,noteFor(8,14)),false,k)
  }
})

test('older prompts stay with their own answers and the export omits other terms, deletions and solutions',()=>{
  const row=(key:string,value:unknown):Entry=>({key,value,at:5,rev:'private'})
  const oldId='termnote:01-03:aaaaaaaaaaaa'
  const other={title:'Old title',prompt:'What used to be here?',text:'old observation'}
  const rows=[
    row(responseKey(1,3,'revision'),noteFor(1,3,'revised note')),
    row(responseKey(1,2,'reason'),null),
    row(responseKey(2,3,'reason'),noteFor(2,3,'term two')),
    row(oldId+':reason',other),
    row(responseKey(1,3,'reason'),{...noteFor(1,3,'initial note'),title:'stale title'}),
    row(responseKey(1,1,'revision'),noteFor(1,1,'first week')),
    row(responseKey(1,4,'reason'),noteFor(1,4,'    '))
  ]
  const db={list<T>(prefix:string){return rows.filter(r=>r.key.startsWith(prefix)) as Entry<T>[]}}
  const notes=termNotes(db,1)
  assert.deepEqual(notes.map(p=>[p.week,p.current,p.reason,p.revision]),[
    [1,true,'','first week'],[3,true,'initial note','revised note'],[3,false,other.text,'']
  ])
  const body=toText(1,notes)
  for(const s of [other.title,other.text,other.prompt,'Earlier question',connections[1][2][0],connections[1][2][1],'first week','revised note'])assert(body.includes(s))
  for(const s of ['stale title','term two',connections[1][2][2],connections[1][0][2]])assert(!body.includes(s))
})

test('all 112 prompts lead to verifiable passages with at least one reading already available',async()=>{
  const remains=new Map(Object.entries(evidence))
  const pathSet=new Set<string>()
  let later=0,now=0,prior=0
  for(let term=1;term<=8;term++)for(let week=1;week<=14;week++){
    const id=noteId(term,week),links=referrals[id]
    assert(links.some(r=>!r.later),id)
    for(const r of links){
      const code=id+'/'+r.course+'/'+r.week
      const passage=remains.get(code)
      assert(passage,code)
      remains.delete(code)
      const from=findCourse(r.course)!.term
      const future=from>term||from===term&&Number(r.week)>week
      assert.equal(future,!!r.later,code)
      if(future)later++
      else if(from===term&&week===Number(r.week))now++
      else prior++
      const url=href(r.course,r.week)
      const book=assignmentFor(url)
      assert(book?.href.includes('#')&&book.pdf,code)
      pathSet.add(url)
      const lesson=await weeks.find(w=>w.course===r.course&&w.id===r.week)!.read()
      assert.equal(!!r.label,!!r.anchor,code)
      if(!r.anchor){
        const place=await checkAt(r.course,r.week)
        assert(place?.focus.includes(passage),code)
      }else if(r.anchor.startsWith('example-')){
        const i=Number(r.anchor.slice(8))-1
        const example=lesson.worked[i]
        assert.equal(example.title,r.label,code)
        assert([example.prompt,...example.steps.map(s=>s.text),example.check].join(' ').includes(passage),code)
      }else{
        const section=lesson.sections.find((_,i)=>readingId(r.course,r.week,i)===r.anchor)
        assert(section,code)
        assert.equal(section.title,r.label,code)
        assert(section.steps.map(s=>s.text).join(' ').includes(passage),code)
      }
    }
  }
  assert.equal(remains.size,0)
  assert.deepEqual([pathSet.size,now,prior,later],[132,115,40,1])
})
