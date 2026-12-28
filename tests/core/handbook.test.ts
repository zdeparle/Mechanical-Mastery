import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {article,parseHandbook,subjects} from '../../src/course/handbook'
import {skills} from '../../src/course/catalog'
import {getLesson} from '../../src/course/book'

test('search understands subject synonyms, math notation, abbreviated references and every glossary term',async()=>{
  const all=await Promise.all(skills.map(async s=>article(await getLesson(s.id))))
  const data=JSON.parse(JSON.stringify(all))
  const index=parseHandbook(data)
  const ids=(s:string)=>subjects(s,index).map(r=>r.id)
  for(const [query,first] of [['6.3','06-03'],['FBD','03-01'],['lever arm wrench','04-01'],['S–N','08-04'],['Bernoulli pressure loss','10-03'],['Euler–Bernoulli','06-03'],['thermal resistance','11-01'],['load sharing','05-03'],['gear ratio','08-01']]){
    assert.equal(ids(query)[0],first,query)
  }
  assert.deepEqual(new Set(ids('wrench')),new Set(['04-01','08-02']))
  for(const a of index){
    assert.equal(ids(a.id)[0],a.id)
    assert(ids(a.title).includes(a.id))
    for(const [key] of a.terms)assert(ids(key).includes(a.id),key)
  }
  assert.throws(()=>parseHandbook([...data.slice(1),data[1]]))
  assert.throws(()=>parseHandbook(data.slice(1)))
  assert(!JSON.stringify(data).includes('"solution":'))
  assert(!JSON.stringify(data).includes('"errors":'))
})
